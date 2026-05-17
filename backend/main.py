import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
from pydantic import BaseModel, Field
from dotenv import load_dotenv

from agents.strategist_agent import get_strategist_decision, revise_decision
from agents.devils_advocate_agent import get_devils_advocate_decision
from agents.analyst_agent import get_analyst_decision

# Load environment variables
load_dotenv()

app = FastAPI(
    title="Captain Cool AI Backend",
    description="Multi-agent cricket strategist system API",
    version="1.0.0"
)

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For development, allow all. Restrict in prod.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return RedirectResponse(url="/docs")

class MatchSituation(BaseModel):
    innings: int = Field(..., description="1 or 2")
    score: int = Field(..., description="Current score")
    wickets: int = Field(..., description="Number of wickets fallen")
    over: float = Field(..., description="Current over (e.g. 16.2)")
    striker: str = Field(..., description="Name of the striker")
    non_striker: str = Field(..., description="Name of the non-striker")
    batting_team: str = Field(..., description="Name of batting team")
    bowling_team: str = Field(..., description="Name of bowling team")
    pitch: str = Field(..., description="Pitch conditions")
    dew: str = Field(..., description="Dew factor")

@app.post("/analyze-match")
async def analyze_match(situation: MatchSituation):
    """
    Receives current match context, passes it to the multi-agent system,
    and returns tactical insights and a final decision.
    """
    # In a real implementation, this would invoke the orchestrator
    # 1. Strategist proposes move
    strategist_initial = get_strategist_decision(situation.model_dump())
    
    # 2. Devil's Advocate challenges it
    devils_advocate_output = get_devils_advocate_decision(situation.model_dump(), strategist_initial)
    
    # 3. Stats Analyst provides data
    analyst_output = get_analyst_decision(situation.model_dump())
    
    # 4. Strategist revises decision to output Final Output
    final_decision = revise_decision(
        match_situation=situation.model_dump(),
        initial_decision=strategist_initial,
        devils_advocate_feedback=devils_advocate_output,
        analyst_data=analyst_output
    )
    
    return {
        "context_summary": f"Innings {situation.innings}: {situation.batting_team} is at {situation.score}/{situation.wickets} ({situation.over} overs) vs {situation.bowling_team}. {situation.striker} is on strike. Pitch is {situation.pitch} with {situation.dew} dew.",
        "strategist_initial": strategist_initial,
        "devil_response": devils_advocate_output,
        "analyst_response": analyst_output,
        "strategist_final": final_decision,
        "final_decision": final_decision
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
