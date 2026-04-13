from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine
from .models.user import Base as UserBase
from .models.job import Base as JobBase

UserBase.metadata.create_all(bind=engine)
JobBase.metadata.create_all(bind=engine)

app = FastAPI(
    title="Freelance Job Aggregator AI",
    description="API for aggregating jobs, AI recommendations, and proposals.",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins, change in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root path defaults to NextJS static layout via the mount below

from app.routers import auth, jobs, ai
app.include_router(auth.router)
app.include_router(jobs.router)
app.include_router(ai.router)

import os
from fastapi.staticfiles import StaticFiles

# Resolve path to the compiled Next.js "out" directory relative to backend
static_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../web/out"))
if os.path.exists(static_dir):
    app.mount("/", StaticFiles(directory=static_dir, html=True), name="static")
