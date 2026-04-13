from sqlalchemy import Column, String, Float, Boolean, JSON, DateTime, ForeignKey, Text
from sqlalchemy.dialects.postgresql import UUID
import uuid
import datetime
from ..database import Base

class Job(Base):
    __tablename__ = "jobs"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    source_platform = Column(String, nullable=False) # UPWORK, LINKEDIN, etc.
    source_id = Column(String, unique=True, nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    budget_min = Column(Float, nullable=True)
    budget_max = Column(Float, nullable=True)
    required_skills = Column(JSON, default=list)
    posted_at = Column(DateTime, default=datetime.datetime.utcnow)
    quality_score = Column(Float, nullable=True)
    is_active = Column(Boolean, default=True)

class Application(Base):
    __tablename__ = "applications"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    job_id = Column(UUID(as_uuid=True), ForeignKey("jobs.id"), nullable=False)
    status = Column(String, default="SAVED") # SAVED, APPLIED, INTERVIEWING
    generated_proposal = Column(Text, nullable=True)
    applied_at = Column(DateTime, default=datetime.datetime.utcnow)
