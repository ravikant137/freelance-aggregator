from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import job as models
from ..schemas import job as schemas

router = APIRouter(prefix="/api/v1/jobs", tags=["Jobs"])

@router.get("/", response_model=List[schemas.JobOut])
def get_jobs(skip: int = 0, limit: int = 20, db: Session = Depends(get_db)):
    jobs = db.query(models.Job).offset(skip).limit(limit).all()
    # If empty, return some dummy data to demo without scrapers
    if not jobs:
        import uuid
        dummy = schemas.JobOut(
            id=uuid.uuid4(),
            source_platform="UPWORK",
            title="Senior React Native Developer Needed",
            description="We need an expert to build a mobile app from our Next.js web app. Experience with AI is a plus.",
            budget_min=50.0,
            budget_max=80.0,
            required_skills=["React Native", "TypeScript", "Expo"],
            quality_score=95.0,
            posted_at="2024-05-10T12:00:00Z",
            is_active=True
        )
        return [dummy]
    return jobs

@router.get("/{job_id}", response_model=schemas.JobOut)
def get_job_by_id(job_id: str, db: Session = Depends(get_db)):
    job = db.query(models.Job).filter(models.Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job
