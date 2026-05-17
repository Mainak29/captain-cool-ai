import json
import sys
import os

# Ensure the parent directory is in the path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from gemini_client import generate_response
from prompts.devils_advocate_prompt import DEVILS_ADVOCATE_SYSTEM_PROMPT

def get_devils_advocate_decision(match_situation: dict, strategist_decision: str) -> str:
    """
    Takes the match situation and the Strategist's proposed plan, 
    and returns the Devil's Advocate's counter-strategy.
    """
    situation_str = json.dumps(match_situation, indent=2)
    
    user_prompt = f"Match Situation:\n{situation_str}\n\nStrategist's Proposed Plan:\n{strategist_decision}\n\nWhat are your concerns and what is your alternative strategy?"
    
    response = generate_response(
        system_prompt=DEVILS_ADVOCATE_SYSTEM_PROMPT,
        user_prompt=user_prompt
    )
    
    return response

if __name__ == "__main__":
    mock_situation = {
        "innings": 2, "score": 145, "wickets": 4, "over": 16.2,
        "striker": "MS Dhoni", "non_striker": "R Jadeja",
        "batting_team": "CSK", "bowling_team": "MI",
        "pitch": "Spin Friendly", "dew": "Heavy"
    }
    mock_strategist = "**Recommended Move:**\nBowl wide yorkers outside off stump.\n**Tactical Reasoning:**\nKeeps it out of Dhoni's arc."
    print(get_devils_advocate_decision(mock_situation, mock_strategist))
