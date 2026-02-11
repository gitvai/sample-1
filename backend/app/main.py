from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import prediction, analytics
from app.database import engine, Base
import app.models # Ensure models are loaded

# Phase 6: Sync Database Tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Student Performance Prediction API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/ping")
async def ping():
    return {"status": "Backend running"}

@app.get("/")
async def root():
    return {"message": "Welcome to Student Performance Prediction API"}

# Include routers - matching Phase 5 requirements (root routes for specific actions)
app.include_router(prediction.router, tags=["prediction"])
app.include_router(analytics.router, tags=["analytics"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
