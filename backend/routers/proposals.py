from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from database import get_db
from models import Proposal, User, ProposalStatus
from schemas import ProposalCreate, ProposalResponse, ProposalDetailResponse
from utils.security import get_current_user
from logger import logger

router = APIRouter()

@router.post("/", response_model=ProposalResponse, status_code=status.HTTP_201_CREATED)
async def create_proposal(
    proposal_data: ProposalCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Submit a new R&D proposal"""
    try:
        logger.info(f"User {current_user.id} submitting proposal: {proposal_data.title}")
        
        if proposal_data.budget < 100000:
            logger.warning(f"Budget too low: {proposal_data.budget}")
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Budget must be at least 1 lakh rupees")
        
        if proposal_data.budget > 50000000:
            logger.warning(f"Budget too high: {proposal_data.budget}")
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Budget cannot exceed 5 crore rupees")
        
        db_proposal = Proposal(
            user_id=current_user.id,
            title=proposal_data.title,
            description=proposal_data.description,
            coal_sector_relevance=proposal_data.coal_sector_relevance,
            technical_approach=proposal_data.technical_approach,
            budget=proposal_data.budget,
            duration_months=proposal_data.duration_months,
            status=ProposalStatus.PENDING
        )
        
        db.add(db_proposal)
        db.commit()
        db.refresh(db_proposal)
        
        logger.info(f"Proposal created successfully: {db_proposal.id}")
        return db_proposal
        
    except HTTPException:
        raise
    except IntegrityError:
        db.rollback()
        logger.error(f"Database integrity error for user {current_user.id}")
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Could not create proposal")
    except Exception as e:
        db.rollback()
        logger.error(f"Unexpected error creating proposal: {str(e)}", exc_info=True)
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="An error occurred while creating the proposal")

@router.get("/my", response_model=list[ProposalResponse])
async def get_my_proposals(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 50
):
    """Get current user's proposals"""
    try:
        logger.info(f"Fetching proposals for user {current_user.id}")
        proposals = db.query(Proposal).filter(Proposal.user_id == current_user.id).offset(skip).limit(limit).all()
        logger.info(f"Found {len(proposals)} proposals")
        return proposals
    except Exception as e:
        logger.error(f"Error fetching proposals: {str(e)}", exc_info=True)
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Could not fetch proposals")

@router.get("/{proposal_id}", response_model=ProposalDetailResponse)
async def get_proposal(
    proposal_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get specific proposal details"""
    try:
        logger.info(f"User {current_user.id} fetching proposal {proposal_id}")
        proposal = db.query(Proposal).filter(Proposal.id == proposal_id).first()
        
        if not proposal:
            logger.warning(f"Proposal not found: {proposal_id}")
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Proposal not found")
        
        if proposal.user_id != current_user.id and not current_user.is_reviewer:
            logger.warning(f"User {current_user.id} tried to access proposal {proposal_id} they don't own")
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied")
        
        return proposal
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching proposal: {str(e)}", exc_info=True)
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Could not fetch proposal")

@router.delete("/{proposal_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_proposal(
    proposal_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a proposal"""
    try:
        logger.info(f"User {current_user.id} deleting proposal {proposal_id}")
        proposal = db.query(Proposal).filter(Proposal.id == proposal_id).first()
        
        if not proposal:
            logger.warning(f"Proposal not found: {proposal_id}")
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Proposal not found")
        
        if proposal.user_id != current_user.id:
            logger.warning(f"User {current_user.id} tried to delete proposal {proposal_id}")
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied")
        
        db.delete(proposal)
        db.commit()
        logger.info(f"Proposal deleted successfully: {proposal_id}")
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        logger.error(f"Error deleting proposal: {str(e)}", exc_info=True)
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Could not delete proposal")