import os
from dotenv import load_dotenv
from google import genai
from google.genai import types

# Load environment variables
load_dotenv()

# Initialize the reusable client
# The client automatically picks up GEMINI_API_KEY from the environment,
# but we explicitly pass it here for clarity.
API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY or API_KEY == "your_api_key_here":
    print("WARNING: GEMINI_API_KEY is not set correctly in .env")

# Create the reusable client instance
client = genai.Client(api_key=API_KEY) if API_KEY else None

def generate_response(system_prompt: str, user_prompt: str) -> str:
    """
    Generates a response using Gemini 1.5 Flash.
    
    Args:
        system_prompt: The persona or instructions for the model.
        user_prompt: The actual user input or request.
        
    Returns:
        The generated text response.
    """
    if not client:
        return "Error: Gemini API key is missing or invalid. Please check your .env file."
        
    try:
        response = client.models.generate_content(
            model='gemini-1.5-flash',
            contents=user_prompt,
            config=types.GenerateContentConfig(
                system_instruction=system_prompt,
                temperature=0.7,
            )
        )
        return response.text
    except Exception as e:
        print(f"Error calling Gemini API: {e}")
        return f"Error generating response: {str(e)}"
