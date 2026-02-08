from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from database import get_db
from models import Proposal, User, Evaluation, ProposalStatus
from schemas import EvaluationResponse
from utils.security import get_current_user
from ml_engine import evaluate_proposal
from logger import logger

router = APIRouter()

@router.post("/{proposal_id}/evaluate", response_model=EvaluationResponse)
async def evaluate(
    proposal_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Evaluate a proposal using ML model"""
    try:
        logger.info(f"User {current_user.id} requesting evaluation for proposal {proposal_id}")
        
        if not isinstance(proposal_id, int) or proposal_id < 1:
            logger.warning(f"Invalid proposal_id: {proposal_id}")
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid proposal ID")
        
        proposal = db.query(Proposal).filter(Proposal.id == proposal_id).first()
        
        if not proposal:
            logger.warning(f"Proposal not found: {proposal_id}")
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Proposal not found")
        
        if proposal.user_id != current_user.id:
            logger.warning(f"User {current_user.id} tried to evaluate proposal {proposal_id}")
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied")
        
        if proposal.status == ProposalStatus.EVALUATED:
            logger.info(f"Proposal {proposal_id} already evaluated")
            return proposal.evaluation
        
        proposal.status = ProposalStatus.EVALUATING
        db.commit()
        
        try:
            # Fetch existing proposals for duplicate detection (exclude current proposal)
            existing_proposals = db.query(Proposal).filter(
                Proposal.id != proposal_id
            ).all()
            existing_proposals_data = [
                {'title': p.title, 'description': p.description}
                for p in existing_proposals
            ]
            
            scores, recommendation, risk_assessment, feedback = evaluate_proposal(
                proposal.title,
                proposal.description,
                proposal.coal_sector_relevance or "",
                proposal.technical_approach or "",
                existing_proposals=existing_proposals_data
            )
        except Exception as e:
            logger.error(f"Evaluation failed for proposal {proposal_id}: {str(e)}")
            proposal.status = ProposalStatus.ERROR
            db.commit()
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Evaluation failed")
        
        if not all(0 <= scores.get(key, -1) <= 100 for key in scores.keys()):
            logger.error(f"Invalid scores for proposal {proposal_id}")
            proposal.status = ProposalStatus.ERROR
            db.commit()
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Invalid evaluation scores")
        
        try:
            evaluation = Evaluation(
                proposal_id=proposal_id,
                technical_feasibility_score=scores['technical_feasibility'],
                financial_viability_score=scores['financial_viability'],
                novelty_in_coal_sector_score=scores['novelty_coal_sector'],
                industry_relevance_score=scores['industry_relevance'],
                safety_compliance_score=scores['safety_compliance'],
                environmental_impact_score=scores['environmental_impact'],
                final_score=scores['final'],
                recommendation=recommendation,
                risk_assessment=risk_assessment,
                feedback=feedback
            )
            
            proposal.status = ProposalStatus.EVALUATED
            db.add(evaluation)
            db.commit()
            db.refresh(evaluation)
            
            logger.info(f"Evaluation completed for proposal {proposal_id}")
            return evaluation
            
        except IntegrityError:
            db.rollback()
            logger.error(f"Database integrity error for proposal {proposal_id}")
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Could not save evaluation")
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        logger.error(f"Unexpected error in evaluate: {str(e)}", exc_info=True)
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Internal server error")

@router.get("/{proposal_id}", response_model=EvaluationResponse)
async def get_evaluation(
    proposal_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get evaluation results"""
    try:
        logger.info(f"Fetching evaluation for proposal {proposal_id}")
        proposal = db.query(Proposal).filter(Proposal.id == proposal_id).first()
        
        if not proposal:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Proposal not found")
        
        if proposal.user_id != current_user.id and not current_user.is_reviewer:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied")
        
        if not proposal.evaluation:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Evaluation not found")
        
        return proposal.evaluation
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching evaluation: {str(e)}", exc_info=True)
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Could not fetch evaluation")