# Captain Cool AI - IPL Tactical Dashboard

A full-stack multi-agent AI system designed to simulate the tactical mindset of elite IPL cricket captains. The system uses a Next.js frontend and a FastAPI backend powered by Gemini 2.5 Pro to orchestrate a debate between a Strategist, a Stats Analyst, and a Devil's Advocate before arriving at a final tactical decision.

## 🚀 How to Run the Project

You will need two separate terminal windows open, one for the backend and one for the frontend.

### 1. Start the FastAPI Backend
Open your first terminal and run:
```bash
cd backend
source venv/bin/activate
uvicorn main:app --reload
```
*The backend will be running at `http://127.0.0.1:8000`. You can view the API documentation at `http://127.0.0.1:8000/docs`.*

### 2. Start the Next.js Frontend
Open your second terminal and run:
```bash
cd frontend
npm run dev
```
*The frontend dashboard will be available at `http://localhost:3000`.*

---

## 🏏 What to Test

Once you have `http://localhost:3000` open in your browser, here are some fun and challenging scenarios to test how the AI agents react and debate with each other:

### Test Case 1: The "Death Overs" Crisis
*   **Innings:** 2nd Innings
*   **Score:** 180
*   **Wickets:** 3
*   **Overs:** 18.2
*   **Striker:** Andre Russell
*   **Pitch Type:** Batting Paradise
*   **Dew Factor:** Heavy
*   **What to watch for:** The Strategist will likely suggest wide yorkers to keep it away from Russell. Watch the Devil's Advocate argue that heavy dew makes yorkers too risky, and see how the Strategist revises their final decision based on that debate!

### Test Case 2: The "Spin Choke" Scenario
*   **Innings:** 1st Innings
*   **Score:** 75
*   **Wickets:** 4
*   **Overs:** 10.0
*   **Striker:** Virat Kohli
*   **Pitch Type:** Spin Friendly
*   **Dew Factor:** None
*   **What to watch for:** See if the Stats Analyst pulls up stats on Kohli's strike rate against spin during the middle overs, and if the Strategist uses that to set an attacking field with a slip.

### Test Case 3: The "Bumrah vs Tailenders" Trap
*   **Innings:** 2nd Innings
*   **Score:** 120
*   **Wickets:** 8
*   **Overs:** 15.0
*   **Bowling Team:** MI
*   **What to watch for:** See if the agents suggest bringing back Bumrah early to quickly wipe out the tail, rather than saving his overs for a death over phase that might never arrive.
