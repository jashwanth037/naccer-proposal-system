from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
import time
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from config import settings
from logger import logger
from database import init_db
from routers.auth import router as auth_router
from routers.proposals import router as proposals_router
from routers.evaluations import router as evaluations_router

try:
    init_db()
except Exception as e:
    logger.error(f"Database init error: {e}")

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info(f"Starting NaCCER API (Environment: {settings.ENVIRONMENT})")
    yield
    logger.info("Shutting down NaCCER API")

app = FastAPI(
    title="NaCCER R&D Proposal Auto-Evaluation API",
    description="AI-powered R&D proposal evaluation system for coal industry",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def log_requests(request: Request, call_next):
    start_time = time.time()
    logger.info(f"{request.method} {request.url.path}")
    
    try:
        response = await call_next(request)
    except Exception as e:
        logger.error(f"Request failed: {str(e)}", exc_info=True)
        return JSONResponse(status_code=500, content={"detail": "Internal server error"})
    
    duration = time.time() - start_time
    logger.info(f"{request.method} {request.url.path} - Status: {response.status_code} - Duration: {duration:.2f}s")
    
    return response

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled exception: {str(exc)}", exc_info=True)
    return JSONResponse(status_code=500, content={"detail": "Internal server error"})

app.include_router(auth_router, prefix="/api/auth", tags=["authentication"])
app.include_router(proposals_router, prefix="/api/proposals", tags=["proposals"])
app.include_router(evaluations_router, prefix="/api/evaluations", tags=["evaluations"])

@app.get("/health", tags=["health"])
async def health():
    return {"status": "healthy", "version": "1.0.0"}

@app.get("/", tags=["root"])
async def root():
    return {
        "name": "NaCCER R&D Proposal Auto-Evaluation API",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/health"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)