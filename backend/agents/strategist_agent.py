import json
import sys
import os

# Ensure the parent directory is in the path to import sibling modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from gemini_client import generate_response
from prompts.strategist_prompt import STRATEGIST_SYSTEM_PROMPT, STRATEGIST_REVISION_PROMPT

def get_strategist_decision(match_situation: dict) -> str:
    """
    Takes the current match situation dictionary, formats it for the LLM,
    and returns the Strategist Agent's tactical decision.
    """
    # Convert the match situation to a clean, readable string
    situation_str = json.dumps(match_situation, indent=2)
    
    user_prompt = f"Here is the current match situation:\n{situation_str}\n\nWhat is your tactical decision?"
    
    # Call the Gemini client
    response = generate_response(
        system_prompt=STRATEGIST_SYSTEM_PROMPT,
        user_prompt=user_prompt
    )
    
    return response

def revise_decision(match_situation: dict, initial_decision: str, devils_advocate_feedback: str, analyst_data: str) -> str:
    """
    Takes the feedback from the Devil's Advocate and Stats Analyst to produce a final revised decision.
    """
    situation_str = json.dumps(match_situation, indent=2)
    
    user_prompt = f"Match Situation:\n{situation_str}\n\nYour Initial Decision:\n{initial_decision}\n\nDevil's Advocate Concerns:\n{devils_advocate_feedback}\n\nStats Analyst Data:\n{analyst_data}\n\nWhat is your final revised decision?"
    
    response = generate_response(
        system_prompt=STRATEGIST_REVISION_PROMPT,
        user_prompt=user_prompt
    )
    
    return response

# For local testing if this file is run directly
if __name__ == "__main__":
    mock_situation = {
        "innings": 2,
        "score": 145,
        "wickets": 4,
        "over": 16.2,
        "striker": "MS Dhoni",
        "non_striker": "R Jadeja",
        "batting_team": "CSK",
        "bowling_team": "MI",
        "pitch": "Spin Friendly",
        "dew": "Heavy"
    }
    print("Evaluating situation...")
    print(get_strategist_decision(mock_situation))
