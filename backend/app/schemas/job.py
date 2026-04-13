from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from uuid import UUID

class JobBase(BaseModel):
    source_platform: str
    title: str
    description: str
    budget_min: Optional[float] = None
    budget_max: Optional[float] = None
    required_skills: List[str] = []
    quality_score: Optional[float] = None

class JobCreate(JobBase):
    source_id: str

class JobOut(JobBase):
    id: UUID
    posted_at: datetime
    is_active: bool

    class Config:
        from_attributes = True

class ProposalRequest(BaseModel):
    job_id: UUID
    tone: Optional[str] = "professional"

class ProposalResponse(BaseModel):
    proposal_text: str
    tips: List[str]
