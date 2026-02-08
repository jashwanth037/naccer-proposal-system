from transformers import pipeline
from difflib import SequenceMatcher
from logger import logger

try:
    classifier = pipeline("zero-shot-classification", model="facebook/bart-large-mnli")
    logger.info("ML model loaded successfully")
except Exception as e:
    logger.error(f"Failed to load ML model: {str(e)}")
    classifier = None

# Coal industry keywords for relevance check
COAL_KEYWORDS = [
    'coal', 'mining', 'mine', 'colliery', 'seam', 'extraction', 'excavation',
    'lignite', 'anthracite', 'bituminous', 'thermal', 'coking', 'coke',
    'underground', 'opencast', 'surface mining', 'pit', 'quarry',
    'methane', 'cbm', 'coal bed', 'gasification', 'combustion',
    'power plant', 'thermal power', 'electricity generation',
    'carbon capture', 'emission', 'pollution', 'dust', 'particulate',
    'safety', 'ventilation', 'roof support', 'subsidence',
    'coal india', 'sccl', 'ncl', 'ecl', 'mcl', 'ccl', 'bccl', 'wecl', 'secl',
    'clean coal', 'coal washing', 'beneficiation', 'ash', 'slag',
    'dragline', 'shovel', 'dumper', 'conveyor', 'crusher',
    'geology', 'stratigraphy', 'deposit', 'reserve', 'exploration'
]

def check_coal_relevance(text: str) -> tuple:
    """Check if the proposal is related to coal industry"""
    text_lower = text.lower()
    
    # Count keyword matches
    matched_keywords = [kw for kw in COAL_KEYWORDS if kw in text_lower]
    keyword_count = len(matched_keywords)
    
    # Calculate relevance score based on keywords
    if keyword_count >= 5:
        return True, 1.0, matched_keywords
    elif keyword_count >= 3:
        return True, 0.7, matched_keywords
    elif keyword_count >= 1:
        return True, 0.4, matched_keywords
    else:
        return False, 0.0, []

def calculate_similarity(text1: str, text2: str) -> float:
    """Calculate text similarity between two proposals (0.0 to 1.0)"""
    # Normalize texts
    text1_clean = text1.lower().strip()
    text2_clean = text2.lower().strip()
    
    # Use SequenceMatcher for similarity ratio
    return SequenceMatcher(None, text1_clean, text2_clean).ratio()

def check_duplicate_proposals(new_text: str, existing_proposals: list) -> tuple:
    """
    Check if the new proposal is similar to existing proposals.
    Returns: (is_duplicate, max_similarity, similar_titles)
    """
    max_similarity = 0.0
    similar_proposals = []
    
    for proposal in existing_proposals:
        # Combine title and description for comparison
        existing_text = f"{proposal.get('title', '')} {proposal.get('description', '')}"
        similarity = calculate_similarity(new_text, existing_text)
        
        if similarity >= 0.75:  # 75% threshold
            similar_proposals.append({
                'title': proposal.get('title', 'Unknown'),
                'similarity': round(similarity * 100, 1)
            })
            if similarity > max_similarity:
                max_similarity = similarity
    
    is_duplicate = max_similarity >= 0.75
    return is_duplicate, max_similarity, similar_proposals

def evaluate_proposal(title: str, description: str, coal_relevance: str, technical_approach: str, existing_proposals: list = None) -> tuple:
    """Evaluate proposal using ML against coal industry criteria"""
    if not classifier:
        logger.error("ML classifier not available")
        raise ValueError("Evaluation service unavailable")
    
    try:
        text = f"{title}. {description}. {coal_relevance}. {technical_approach}"
        if len(text) > 2000:
            text = text[:2000]
        
        logger.info(f"Evaluating proposal: {title[:50]}...")
        
        # STEP 0: Check for duplicate/similar proposals
        similarity_penalty = 0
        similarity_feedback = ""
        if existing_proposals:
            is_duplicate, max_similarity, similar_proposals = check_duplicate_proposals(
                f"{title} {description}", 
                existing_proposals
            )
            if is_duplicate:
                similarity_penalty = max_similarity * 40  # Up to 40% penalty for 100% match
                similar_titles = [f"'{p['title']}' ({p['similarity']}% similar)" for p in similar_proposals[:3]]
                similarity_feedback = f"⚠️ SIMILARITY WARNING: This proposal is similar to existing submissions: {', '.join(similar_titles)}. "
                logger.warning(f"Duplicate detected for '{title[:50]}' - {max_similarity*100:.1f}% similar")
        
        # STEP 1: Check coal industry relevance first
        is_relevant, relevance_multiplier, matched_keywords = check_coal_relevance(text)
        
        if not is_relevant:
            logger.warning(f"Proposal '{title[:50]}' rejected - not related to coal industry")
            scores = {
                'technical_feasibility': 10.0,
                'financial_viability': 10.0,
                'novelty_coal_sector': 5.0,
                'industry_relevance': 5.0,
                'safety_compliance': 10.0,
                'environmental_impact': 10.0,
                'final': 8.0
            }
            recommendation = "FAIL"
            risk_assessment = "Proposal is NOT related to coal industry. Please submit proposals relevant to coal mining, processing, or power generation."
            feedback = "❌ This proposal does not appear to be related to the coal industry. NaCCER only evaluates R&D proposals for coal sector applications. Please revise your proposal to focus on coal mining, coal processing, thermal power, or related areas."
            return scores, recommendation, risk_assessment, feedback
        
        logger.info(f"Coal relevance confirmed. Matched keywords: {matched_keywords[:5]}")
        
        # STEP 2: Evaluate using ML model
        # 1. TECHNICAL FEASIBILITY
        tech_labels = ["technically feasible for coal industry", "challenging but possible", "not feasible"]
        tech_result = classifier(text, tech_labels)
        technical_feasibility = tech_result['scores'][0] * 100 * relevance_multiplier
        
        # 2. FINANCIAL VIABILITY
        fin_labels = ["financially viable", "uncertain viability", "financially risky"]
        fin_result = classifier(text, fin_labels)
        financial_viability = fin_result['scores'][0] * 100 * relevance_multiplier
        
        # 3. NOVELTY IN COAL SECTOR (affected by duplicates)
        nov_labels = ["novel innovation for coal sector", "incremental improvement", "existing common approach"]
        nov_result = classifier(text, nov_labels)
        novelty_coal = nov_result['scores'][0] * 100 * relevance_multiplier
        # Apply duplicate penalty to novelty
        if similarity_penalty > 0:
            novelty_coal = max(5, novelty_coal - similarity_penalty)
        
        # 4. INDUSTRY RELEVANCE (ML check in addition to keyword check)
        rel_labels = ["directly applicable to coal mining or power", "somewhat related to coal industry", "not related to coal industry"]
        rel_result = classifier(text, rel_labels)
        ml_relevance = rel_result['scores'][0] * 100
        industry_relevance = min(ml_relevance, relevance_multiplier * 100)
        
        # 5. SAFETY COMPLIANCE
        safe_labels = ["addresses mining safety concerns", "safety neutral", "potential safety risk"]
        safe_result = classifier(text, safe_labels)
        safety_compliance = safe_result['scores'][0] * 100 * relevance_multiplier
        
        # 6. ENVIRONMENTAL IMPACT
        env_labels = ["reduces environmental impact of coal", "neutral environmental impact", "increases pollution"]
        env_result = classifier(text, env_labels)
        environmental_impact = env_result['scores'][0] * 100 * relevance_multiplier
        
        # Weighted Final Score with stricter calculation
        final_score = (
            technical_feasibility * 0.20 +
            financial_viability * 0.15 +
            novelty_coal * 0.15 +
            industry_relevance * 0.30 +
            safety_compliance * 0.10 +
            environmental_impact * 0.10
        )
        
        # Apply penalty if industry relevance is low
        if industry_relevance < 50:
            final_score = final_score * 0.7
        
        # Apply additional penalty for duplicate proposals
        if similarity_penalty > 0:
            final_score = max(10, final_score - (similarity_penalty * 0.5))
        
        scores = {
            'technical_feasibility': max(0, min(100, round(technical_feasibility, 2))),
            'financial_viability': max(0, min(100, round(financial_viability, 2))),
            'novelty_coal_sector': max(0, min(100, round(novelty_coal, 2))),
            'industry_relevance': max(0, min(100, round(industry_relevance, 2))),
            'safety_compliance': max(0, min(100, round(safety_compliance, 2))),
            'environmental_impact': max(0, min(100, round(environmental_impact, 2))),
            'final': max(0, min(100, round(final_score, 2)))
        }
        
        recommendation, risk_assessment = generate_recommendation(scores, similarity_penalty > 0)
        feedback = generate_feedback(scores, matched_keywords)
        
        # Prepend similarity warning to feedback
        if similarity_feedback:
            feedback = similarity_feedback + feedback
        
        logger.info(f"Evaluation completed. Final score: {scores['final']}, Recommendation: {recommendation}")
        return scores, recommendation, risk_assessment, feedback
        
    except Exception as e:
        logger.error(f"Evaluation error: {str(e)}", exc_info=True)
        raise ValueError(f"Evaluation failed: {str(e)}")

def generate_recommendation(scores: dict, has_duplicate: bool = False) -> tuple:
    """Generate recommendation and risk assessment"""
    final_score = scores['final']
    industry_relevance = scores['industry_relevance']
    
    # Strict check: low industry relevance = automatic FAIL
    if industry_relevance < 40:
        return "FAIL", "Proposal lacks clear relevance to coal industry"
    
    # Check for duplicate
    if has_duplicate and scores['novelty_coal_sector'] < 30:
        return "FAIL", "Proposal is too similar to existing submissions - lacks originality"
    
    if final_score >= 70:
        recommendation = "PASS"
        if has_duplicate:
            risk = "Similar proposal exists - consider differentiating approach"
        elif scores['safety_compliance'] < 60:
            risk = "Safety concerns require attention despite good overall score"
        elif scores['financial_viability'] < 60:
            risk = "Financial viability needs more clarity"
        else:
            risk = "Low risk - recommended for detailed expert review"
    elif final_score >= 45:
        recommendation = "REVIEW"
        risks = []
        if has_duplicate:
            risks.append("Similar to existing proposal")
        if scores['technical_feasibility'] < 60:
            risks.append("Technical feasibility uncertain")
        if scores['industry_relevance'] < 60:
            risks.append("Coal industry relevance needs strengthening")
        if scores['financial_viability'] < 60:
            risks.append("Budget justification needed")
        risk = "; ".join(risks) if risks else "Requires expert panel review"
    else:
        recommendation = "FAIL"
        if has_duplicate:
            risk = "Too similar to existing proposals and does not meet criteria"
        elif scores['industry_relevance'] < 50:
            risk = "Insufficient relevance to coal industry needs"
        elif scores['technical_feasibility'] < 40:
            risk = "Technical approach not feasible for coal operations"
        else:
            risk = "Does not meet minimum evaluation criteria for coal R&D"
    
    return recommendation, risk

def generate_feedback(scores: dict, matched_keywords: list = None) -> str:
    """Generate human-readable feedback"""
    feedback_parts = []
    
    # Industry relevance feedback first
    if scores['industry_relevance'] >= 70:
        feedback_parts.append("✓ Strong alignment with coal industry needs")
    elif scores['industry_relevance'] >= 50:
        feedback_parts.append("→ Strengthen coal industry application focus")
    else:
        feedback_parts.append("✗ Weak coal industry relevance - major revision needed")
    
    if scores['technical_feasibility'] >= 70:
        feedback_parts.append("✓ Technically sound for coal operations")
    elif scores['technical_feasibility'] >= 50:
        feedback_parts.append("→ Clarify technical implementation for mining context")
    else:
        feedback_parts.append("✗ Technical approach needs significant work")
    
    if scores['financial_viability'] >= 70:
        feedback_parts.append("✓ Good financial planning")
    else:
        feedback_parts.append("→ Provide detailed budget justification")
    
    if scores['novelty_coal_sector'] >= 70:
        feedback_parts.append("✓ Novel approach for coal sector")
    elif scores['novelty_coal_sector'] >= 40:
        feedback_parts.append("→ Highlight innovation vs existing solutions")
    else:
        feedback_parts.append("✗ Low novelty - too similar to existing work")
    
    if scores['safety_compliance'] >= 70:
        feedback_parts.append("✓ Addresses mining safety effectively")
    else:
        feedback_parts.append("→ Include safety impact assessment")
    
    if scores['environmental_impact'] >= 70:
        feedback_parts.append("✓ Positive environmental considerations")
    else:
        feedback_parts.append("→ Address environmental implications")
    
    return " | ".join(feedback_parts)