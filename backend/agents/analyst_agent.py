import json
import sys
import os

# Ensure the parent directory is in the path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from gemini_client import generate_response
from prompts.analyst_prompt import ANALYST_SYSTEM_PROMPT

def get_analyst_decision(match_situation: dict) -> str:
    """
    Takes the match situation and returns the Stats Analyst's data-driven insights.
    """
    situation_str = json.dumps(match_situation, indent=2)
    
    user_prompt = f"Here is the current match situation:\n{situation_str}\n\nProvide your statistical analysis."
    
    response = generate_response(
        system_prompt=ANALYST_SYSTEM_PROMPT,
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
    print(get_analyst_decision(mock_situation))
