from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from datetime import timedelta

from database import get_db
from schemas import UserCreate, UserResponse, TokenResponse
from models import User
from logger import logger
from utils.security import hash_password, verify_password, create_access_token, get_current_user

router = APIRouter()  # <-- THIS LINE IS CRITICAL

@router.post("/signup", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def signup(user: UserCreate, db: Session = Depends(get_db)):
    """Register a new researcher"""
    try:
        logger.info(f"Signup attempt for email: {user.email}")
        
        existing_user = db.query(User).filter(User.email == user.email).first()
        if existing_user:
            logger.warning(f"Signup failed: Email already registered - {user.email}")
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already registered")
        
        db_user = User(
            email=user.email,
            password_hash=hash_password(user.password),
            full_name=user.full_name,
            institution=user.institution
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        
        logger.info(f"User created successfully: {user.email}")
        return db_user
        
    except IntegrityError:
        db.rollback()
        logger.error(f"Database integrity error during signup: {user.email}")
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Could not create user")
    except Exception as e:
        db.rollback()
        logger.error(f"Unexpected error during signup: {str(e)}", exc_info=True)
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="An error occurred during registration")

@router.post("/login", response_model=TokenResponse)
async def login(email: str, password: str, db: Session = Depends(get_db)):
    """Login user and return JWT token"""
    try:
        logger.info(f"Login attempt for email: {email}")
        
        user = db.query(User).filter(User.email == email).first()
        if not user:
            logger.warning(f"Login failed: User not found - {email}")
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")
        
        if not verify_password(password, user.password_hash):
            logger.warning(f"Login failed: Invalid password - {email}")
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")
        
        if not user.is_active:
            logger.warning(f"Login failed: User inactive - {email}")
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="User account is inactive")
        
        access_token = create_access_token(data={"sub": str(user.id)}, expires_delta=timedelta(hours=24))
        
        logger.info(f"User logged in successfully: {email}")
        
        return {"access_token": access_token, "token_type": "bearer", "expires_in": 86400}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Unexpected error during login: {str(e)}", exc_info=True)
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="An error occurred during login")

@router.get("/me", response_model=UserResponse)
async def get_me(current_user: User = Depends(get_current_user)):
    """Get current user profile"""
    logger.info(f"User {current_user.id} fetching profile")
    return current_user