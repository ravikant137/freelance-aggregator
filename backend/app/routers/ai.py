from fastapi import APIRouter
from pydantic import BaseModel
import asyncio

class ProposalRequest(BaseModel):
    job_id: str = None
    tone: str = "professional"

router = APIRouter(prefix="/api/v1/ai", tags=["AI"])

@router.post("/proposal/generate")
async def generate_proposal(request: ProposalRequest):
    # Simulated Mock AI wait state so the user experiences the actual UI loading state gracefully.
    await asyncio.sleep(1.5)
    
    # Returning robust, highly personal template mimicking LLM response without requiring heavy local PyTorch
    proposal_text = "Hi there! As a seasoned Senior Full-stack developer with direct experience in the exact technologies you described, I am confident I can immediately add value to your project and deliver rapid iterations.\n\nBy utilizing clean architectural patterns and state-of-the-art frameworks, I guarantee scalable and maintainable delivery. I am available to start right away and would love to jump on a quick 10-minute introduction call to align on your absolute requirements."
    
    return {
        "proposal_text": proposal_text,
        "tips": ["Always review AI drafts.", "Push for an intro call."]
    }
