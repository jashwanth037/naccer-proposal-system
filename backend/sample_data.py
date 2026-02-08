from database import SessionLocal, init_db
from models import User, Proposal
from utils.security import hash_password
from logger import logger

def load_sample_data():
    """Load sample coal industry proposals for testing"""
    init_db()
    db = SessionLocal()
    
    try:
        user_count = db.query(User).count()
        if user_count > 0:
            logger.info("Sample data already exists")
            return
        
        logger.info("Loading sample data...")
        
        # Create sample users
        users = [
            User(
                email="researcher1@iit.ac.in",
                password_hash=hash_password("Password123"),
                full_name="Dr. Rajesh Kumar",
                institution="IIT Delhi",
                is_reviewer=False
            ),
            User(
                email="researcher2@nit.ac.in",
                password_hash=hash_password("Password123"),
                full_name="Prof. Priya Singh",
                institution="NIT Rourkee",
                is_reviewer=False
            ),
            User(
                email="reviewer@naccer.org",
                password_hash=hash_password("Password123"),
                full_name="Dr. Expert Reviewer",
                institution="NaCCER",
                is_reviewer=True
            )
        ]
        
        for user in users:
            db.add(user)
        
        db.commit()
        logger.info(f"Created {len(users)} sample users")
        
        # Create sample proposals
        proposals = [
            Proposal(
                user_id=1,
                title="IoT-Based Coal Mine Safety Monitoring System",
                description="A comprehensive IoT and AI-based system for real-time monitoring of coal mining operations to detect and prevent safety hazards including methane accumulation, structural instability, and worker health monitoring.",
                coal_sector_relevance="Directly addresses critical safety challenges in coal mining including methane explosion prevention, spontaneous combustion detection, and worker safety monitoring - key concerns for Indian coal industry.",
                technical_approach="Deploy wireless sensor networks throughout mining areas with cloud-based AI analysis. Use machine learning models trained on mining incident data to predict hazards 24-48 hours in advance.",
                budget=4500000,
                duration_months=30
            ),
            Proposal(
                user_id=2,
                title="Automated Coal Quality Assessment Using Deep Learning",
                description="Development of an automated system using deep learning computer vision to assess coal quality parameters in real-time at mining sites, reducing manual sampling and improving accuracy.",
                coal_sector_relevance="Coal quality impacts revenue and market competitiveness. Current manual sampling is time-consuming and inconsistent. This system will improve quality control for major coal producers.",
                technical_approach="Use convolutional neural networks to analyze coal samples through automated image processing. Train models on thousands of coal samples with known quality parameters.",
                budget=2500000,
                duration_months=18
            ),
            Proposal(
                user_id=1,
                title="Methane Emission Reduction in Coal Mines",
                description="Research and implementation of methane capture and utilization technologies in active coal mining operations to reduce greenhouse gas emissions and improve safety.",
                coal_sector_relevance="Methane emissions from coal mines are a major environmental concern and safety hazard. This addresses both safety and environmental objectives of the coal industry.",
                technical_approach="Implement catalytic conversion systems to convert captured methane into useful energy. Deploy monitoring systems to track emissions and validate reductions.",
                budget=5000000,
                duration_months=36
            ),
            Proposal(
                user_id=2,
                title="Underground Water Management in Coal Extraction",
                description="Advanced water management system for reducing environmental impact and improving safety in underground coal mining operations.",
                coal_sector_relevance="Water management is critical for sustainable coal mining. This technology reduces environmental impact and improves operational safety.",
                technical_approach="Deploy smart sensors and AI-driven pumping systems for optimal water management in coal mines.",
                budget=3200000,
                duration_months=24
            ),
            Proposal(
                user_id=1,
                title="Autonomous Coal Mine Transportation System",
                description="Development of autonomous vehicles and transport system for coal mining operations to reduce worker risk and improve efficiency.",
                coal_sector_relevance="Worker safety and operational efficiency are critical. Autonomous transport reduces accident risks and increases productivity.",
                technical_approach="Use autonomous vehicles equipped with advanced sensors and AI navigation systems for coal transportation within mines.",
                budget=8000000,
                duration_months=42
            )
        ]
        
        for proposal in proposals:
            db.add(proposal)
        
        db.commit()
        logger.info(f"Created {len(proposals)} sample proposals")
        logger.info("Sample data loaded successfully!")
        
    except Exception as e:
        db.rollback()
        logger.error(f"Error loading sample data: {str(e)}", exc_info=True)
    finally:
        db.close()

if __name__ == "__main__":
    load_sample_data()