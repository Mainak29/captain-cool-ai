"use client";

import React, { useState } from "react";
import { 
  Activity, 
  BarChart2, 
  Brain, 
  Crosshair, 
  ShieldAlert, 
  Trophy, 
  Wind, 
  Zap,
  Swords,
  Layers
} from "lucide-react";

export default function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [apiData, setApiData] = useState<any>(null);

  const handleDecision = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setShowResults(false);
    
    const formData = new FormData(e.currentTarget);
    const payload = {
      innings: Number(formData.get("innings")),
      score: Number(formData.get("score")),
      wickets: Number(formData.get("wickets")),
      over: Number(formData.get("over")),
      striker: formData.get("striker") as str,
      non_striker: formData.get("non_striker") as str,
      batting_team: formData.get("batting_team") as str,
      bowling_team: formData.get("bowling_team") as str,
      pitch: formData.get("pitch") as str,
      dew: formData.get("dew") as str
    };

    try {
      const res = await fetch("http://127.0.0.1:8000/analyze-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      setApiData(data);
      setShowResults(true);
    } catch (err) {
      console.error(err);
      alert("Error connecting to backend API. Make sure it is running on port 8000!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 font-sans">
      {/* Header */}
      <header className="mb-8 flex items-center justify-between border-b border-cricket-border pb-4">
        <div className="flex items-center gap-3">
          <div className="bg-cricket-accent p-2 rounded-lg">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight uppercase">Captain Cool <span className="neon-text">AI</span></h1>
            <p className="text-slate-400 text-sm tracking-widest uppercase">IPL Tactical Command Center</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-cricket-card border border-cricket-border rounded-full">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-xs font-semibold tracking-wider">LIVE FEED</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Input Form */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 border-b border-cricket-border pb-2">
              <Layers className="w-5 h-5 text-cricket-accent" />
              Match Situation
            </h2>
            
            <form onSubmit={handleDecision} className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Innings</label>
                  <select name="innings" defaultValue="2" className="w-full bg-slate-900 border border-cricket-border rounded p-2 text-sm focus:outline-none focus:border-cricket-highlight transition-colors">
                    <option value="1">1st Innings</option>
                    <option value="2">2nd Innings</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Batting Team</label>
                  <select name="batting_team" defaultValue="CSK" className="w-full bg-slate-900 border border-cricket-border rounded p-2 text-sm focus:outline-none focus:border-cricket-highlight transition-colors">
                    <option>CSK</option>
                    <option>MI</option>
                    <option>RCB</option>
                    <option>KKR</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Bowling Team</label>
                  <select name="bowling_team" defaultValue="MI" className="w-full bg-slate-900 border border-cricket-border rounded p-2 text-sm focus:outline-none focus:border-cricket-highlight transition-colors">
                    <option>MI</option>
                    <option>CSK</option>
                    <option>RCB</option>
                    <option>KKR</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Score</label>
                  <input name="score" type="number" defaultValue={145} className="w-full bg-slate-900 border border-cricket-border rounded p-2 text-sm font-mono text-center focus:outline-none focus:border-cricket-highlight transition-colors" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Wickets</label>
                  <input name="wickets" type="number" defaultValue={4} className="w-full bg-slate-900 border border-cricket-border rounded p-2 text-sm font-mono text-center focus:outline-none focus:border-cricket-highlight transition-colors" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Overs</label>
                  <input name="over" type="number" step="0.1" defaultValue={16.2} className="w-full bg-slate-900 border border-cricket-border rounded p-2 text-sm font-mono text-center focus:outline-none focus:border-cricket-highlight transition-colors" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Striker</label>
                  <input name="striker" type="text" defaultValue="MS Dhoni" className="w-full bg-slate-900 border border-cricket-border rounded p-2 text-sm focus:outline-none focus:border-cricket-highlight transition-colors" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Non-Striker</label>
                  <input name="non_striker" type="text" defaultValue="R Jadeja" className="w-full bg-slate-900 border border-cricket-border rounded p-2 text-sm focus:outline-none focus:border-cricket-highlight transition-colors" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Pitch Type</label>
                  <select name="pitch" defaultValue="Spin Friendly" className="w-full bg-slate-900 border border-cricket-border rounded p-2 text-sm focus:outline-none focus:border-cricket-highlight transition-colors">
                    <option>Spin Friendly</option>
                    <option>Pace Friendly</option>
                    <option>Batting Paradise</option>
                    <option>Two-Paced</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Dew Factor</label>
                  <select name="dew" defaultValue="Heavy" className="w-full bg-slate-900 border border-cricket-border rounded p-2 text-sm focus:outline-none focus:border-cricket-highlight transition-colors">
                    <option>Heavy</option>
                    <option>Moderate</option>
                    <option>Light</option>
                    <option>None</option>
                  </select>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 bg-gradient-to-r from-cricket-highlight to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold rounded-lg shadow-lg shadow-blue-900/50 flex justify-center items-center gap-2 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-wider"
                >
                  {loading ? (
                    <span className="animate-pulse flex items-center gap-2">
                      <Brain className="w-5 h-5 animate-spin" /> Captain is thinking...
                    </span>
                  ) : (
                    <>
                      <Zap className="w-5 h-5" /> Get Captain Decision
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Output Panels */}
        <div className="lg:col-span-8 space-y-6">
          {!showResults && !loading && (
            <div className="glass-card h-full min-h-[400px] flex flex-col items-center justify-center text-slate-500 p-8 text-center">
              <Swords className="w-16 h-16 mb-4 opacity-20" />
              <h3 className="text-xl font-medium text-slate-400">Awaiting Match Situation</h3>
              <p className="mt-2 text-sm max-w-sm">Enter the current match parameters and request a decision to activate the multi-agent analysis protocol.</p>
            </div>
          )}

          {loading && (
            <div className="glass-card h-full min-h-[400px] flex flex-col items-center justify-center p-8">
              <div className="relative">
                <div className="w-24 h-24 border-4 border-slate-700 border-t-cricket-highlight rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Brain className="w-8 h-8 text-cricket-highlight animate-pulse" />
                </div>
              </div>
              <p className="mt-6 text-lg font-medium text-cricket-highlight tracking-widest uppercase animate-pulse">Captain is thinking...</p>
              <div className="flex gap-2 mt-4">
                <div className="w-2 h-2 bg-cricket-accent rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-cricket-accent rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-cricket-accent rounded-full animate-bounce"></div>
              </div>
            </div>
          )}

          {showResults && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              
              {/* 1. Match Summary */}
              <div className="glass-card p-5 border-l-4 border-l-cricket-green">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-5 h-5 text-cricket-green" />
                  <h3 className="font-bold uppercase tracking-wider text-sm">Match Context</h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {apiData?.context_summary}
                </p>
              </div>

              {/* Grid for Agents */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 2. Strategist Agent */}
                <div className="glass-card p-5 relative overflow-hidden group hover:border-cricket-accent transition-colors">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Crosshair className="w-16 h-16" />
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="bg-cricket-accent/20 p-1.5 rounded">
                      <Crosshair className="w-4 h-4 text-cricket-accent" />
                    </div>
                    <h3 className="font-bold text-cricket-accent uppercase tracking-wider text-sm">Strategist</h3>
                  </div>
                  <div className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {apiData?.strategist_initial}
                  </div>
                </div>

                {/* 3. Stats Analyst Agent */}
                <div className="glass-card p-5 relative overflow-hidden group hover:border-purple-500 transition-colors">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <BarChart2 className="w-16 h-16" />
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="bg-purple-500/20 p-1.5 rounded">
                      <BarChart2 className="w-4 h-4 text-purple-400" />
                    </div>
                    <h3 className="font-bold text-purple-400 uppercase tracking-wider text-sm">Data Analyst</h3>
                  </div>
                  <div className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {apiData?.analyst_response}
                  </div>
                </div>

                {/* 4. Devil's Advocate Agent */}
                <div className="glass-card p-5 md:col-span-2 relative overflow-hidden group hover:border-red-500 transition-colors border border-red-500/20">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 p-4 opacity-5">
                    <ShieldAlert className="w-24 h-24 text-red-500" />
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="bg-red-500/20 p-1.5 rounded">
                      <ShieldAlert className="w-4 h-4 text-red-400" />
                    </div>
                    <h3 className="font-bold text-red-400 uppercase tracking-wider text-sm">Devil's Advocate</h3>
                  </div>
                  <div className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {apiData?.devil_response}
                  </div>
                </div>
              </div>

              {/* 5. Final Decision */}
              <div className="relative p-[2px] rounded-xl bg-gradient-to-r from-cricket-highlight via-cricket-accent to-cricket-highlight animate-gradient-x shadow-2xl shadow-blue-900/30">
                <div className="bg-slate-900 rounded-xl p-6 h-full w-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-gradient-to-br from-cricket-highlight to-blue-700 p-2 rounded-full shadow-lg">
                      <Trophy className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-xl font-bold uppercase tracking-widest text-white">Captain's Call</h2>
                  </div>
                  <div className="pl-11 text-lg text-slate-200 font-medium whitespace-pre-wrap leading-relaxed">
                    {apiData?.final_decision}
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
