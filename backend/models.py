from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, Boolean
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime
from enum import Enum as PyEnum

class ProposalStatus(str, PyEnum):
    PENDING = "pending"
    EVALUATING = "evaluating"
    EVALUATED = "evaluated"
    ERROR = "error"

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    full_name = Column(String, nullable=False)
    institution = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)
    is_reviewer = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    proposals = relationship("Proposal", back_populates="user", cascade="all, delete-orphan")

class Proposal(Base):
    __tablename__ = "proposals"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    coal_sector_relevance = Column(Text, nullable=True)
    technical_approach = Column(Text, nullable=True)
    budget = Column(Float, nullable=True)
    duration_months = Column(Integer, nullable=True)
    file_url = Column(String, nullable=True)
    status = Column(String, default=ProposalStatus.PENDING, nullable=False)
    submitted_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    user = relationship("User", back_populates="proposals")
    evaluation = relationship("Evaluation", back_populates="proposal", uselist=False, cascade="all, delete-orphan")

class Evaluation(Base):
    __tablename__ = "evaluations"
    
    id = Column(Integer, primary_key=True, index=True)
    proposal_id = Column(Integer, ForeignKey("proposals.id"), nullable=False)
    technical_feasibility_score = Column(Float, nullable=False)
    financial_viability_score = Column(Float, nullable=False)
    novelty_in_coal_sector_score = Column(Float, nullable=False)
    industry_relevance_score = Column(Float, nullable=False)
    safety_compliance_score = Column(Float, nullable=False)
    environmental_impact_score = Column(Float, nullable=False)
    final_score = Column(Float, nullable=False)
    recommendation = Column(String, nullable=False)
    risk_assessment = Column(Text, nullable=True)
    feedback = Column(Text, nullable=False)
    evaluated_at = Column(DateTime, default=datetime.utcnow)
    
    proposal = relationship("Proposal", back_populates="evaluation")