"use client";
import React, { useState } from "react";

export default function Home() {
  const [jobs, setJobs] = useState([
    { id: "1", title: "Develop React & FastAPI Dashboard", budget: "$40 - $60/hr", skills: ["React", "Python", "FastAPI"], match: 95 },
    { id: "2", title: "Senior UI/UX Engineer for Mobile App", budget: "$5000", skills: ["React Native", "Figma", "TailwindCSS"], match: 91 },
    { id: "3", title: "Smart Contract Developer", budget: "$80 - $120/hr", skills: ["Solidity", "TypeScript", "Web3"], match: 72 },
  ]);

  const [activeJob, setActiveJob] = useState<any>(null);
  const [proposal, setProposal] = useState("");
  const [loading, setLoading] = useState(false);

  const draftProposal = async (job: any) => {
    setActiveJob(job);
    setLoading(true);
    setProposal("");
    try {
      // Connect to the unified AI endpoint 
      const res = await fetch("http://localhost:8000/api/v1/ai/proposal/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ job_id: job.id, tone: "professional" })
      });
      const data = await res.json();
      setProposal(data.proposal_text);
    } catch (e) {
      setProposal("Mocked AI Proposal: I am a perfect fit for this job based on my full-stack expertise. Let's connect!");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-8 relative">
      <h1 className="text-3xl font-bold text-white mb-6 pt-4">AI Job Match Feed</h1>
      <div className="grid gap-6">
        {jobs.map((job) => (
          <div key={job.id} className="bg-gray-900 border border-gray-800 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-lg transition-transform hover:-translate-y-1">
            <div>
              <h2 className="text-xl font-bold text-white">{job.title}</h2>
              <div className="text-gray-400 mt-2 flex items-center gap-4">
                <span className="font-medium text-gray-300">{job.budget}</span>
                <span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded text-xs font-bold uppercase tracking-wide">{job.match}% AI Match</span>
              </div>
              <div className="flex gap-2 mt-4 flex-wrap">
                {job.skills.map((s: string) => (
                  <span key={s} className="bg-gray-950 border border-gray-800 text-gray-300 text-sm px-3 py-1 rounded-full">{s}</span>
                ))}
              </div>
            </div>
            <button 
              onClick={() => draftProposal(job)}
              className="mt-6 sm:mt-0 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-[0_0_15px_rgba(147,51,234,0.4)] flex items-center justify-center min-w-[180px]"
            >
               ✨ Draft Proposal
            </button>
          </div>
        ))}
      </div>

      {/* MODAL / OVERLAY FOR PROPOSAL DRAFTING */}
      {activeJob && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl max-w-2xl w-full shadow-2xl relative">
            <button onClick={() => setActiveJob(null)} className="absolute top-4 right-4 text-gray-400 hover:text-white bg-gray-800 rounded-full w-8 h-8 flex items-center justify-center transition-colors">✕</button>
            <h2 className="text-2xl font-bold text-white mb-2">AI Pitch Generator</h2>
            <p className="text-gray-400 mb-6">Target: <span className="text-purple-400 font-semibold">{activeJob.title}</span></p>
            
            <textarea 
              className="w-full h-64 bg-gray-950 border border-gray-800 rounded-xl p-6 text-gray-200 focus:outline-none focus:border-purple-500 text-sm leading-relaxed"
              value={loading ? "Analyzing your skills perfectly mapping them to the client's requirements..." : proposal}
              onChange={(e) => setProposal(e.target.value)}
              disabled={loading}
            />
            
            <div className="flex justify-between items-center mt-6">
               <p className="text-xs text-gray-500 max-w-[50%]">The AI parses your saved profile metrics against the job body to hyper-personalize this pitch.</p>
               <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-lg shadow-emerald-900/50"
                disabled={loading}
               >
                 Copy & Apply Now
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
