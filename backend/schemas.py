from pydantic import BaseModel, EmailStr, Field, field_validator
from datetime import datetime
from typing import Optional

class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8)
    full_name: str = Field(..., min_length=2)
    institution: Optional[str] = None
    
    @field_validator('password')
    def validate_password(cls, v):
        if not any(char.isdigit() for char in v):
            raise ValueError('Password must contain at least one digit')
        if not any(char.isupper() for char in v):
            raise ValueError('Password must contain at least one uppercase letter')
        return v

class UserResponse(BaseModel):
    id: int
    email: str
    full_name: str
    institution: Optional[str] = None
    is_reviewer: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class ProposalCreate(BaseModel):
    title: str = Field(..., min_length=5, max_length=300)
    description: str = Field(..., min_length=50, max_length=10000)
    coal_sector_relevance: str = Field(..., min_length=20, max_length=5000)
    technical_approach: str = Field(..., min_length=20, max_length=5000)
    budget: float = Field(..., gt=0)
    duration_months: int = Field(..., gt=0, le=60)

class ProposalResponse(BaseModel):
    id: int
    title: str
    description: str
    budget: float
    duration_months: int
    status: str
    submitted_at: datetime
    
    class Config:
        from_attributes = True

class EvaluationResponse(BaseModel):
    id: int
    technical_feasibility_score: float
    financial_viability_score: float
    novelty_in_coal_sector_score: float
    industry_relevance_score: float
    safety_compliance_score: float
    environmental_impact_score: float
    final_score: float
    recommendation: str
    risk_assessment: Optional[str] = None
    feedback: str
    evaluated_at: datetime
    
    class Config:
        from_attributes = True

class ProposalDetailResponse(ProposalResponse):
    coal_sector_relevance: str
    technical_approach: str
    evaluation: Optional[EvaluationResponse] = None

class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    expires_in: int