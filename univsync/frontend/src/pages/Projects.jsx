import React, { useEffect, useState } from "react";
import API from "../lib/api";
import { Link } from "react-router-dom";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    API.get("/api/projects").then(res => setProjects(res.data.data || []))
      .catch(() => {
        setProjects([
          { id: "local-1", title: "NeuralNet Portfolio Engine", description: "AI-driven portfolio generator", sync_score: 94 },
          { id: "local-2", title: "DevPulse Health Monitor", description: "Real-time monitoring tool", sync_score: 88 }
        ]);
      });
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">My Projects</h2>
        <button className="bg-blue-600 px-4 py-2 rounded-md">Add New Project</button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {projects.map(p => (
          <div key={p.id} className="p-4 card">
            <div className="flex items-center gap-3">
              <div className="w-16 h-12 bg-gradient-to-br from-slate-800 to-slate-700 rounded-md flex items-center justify-center">Preview</div>
              <div>
                <div className="font-semibold">{p.title}</div>
                <div className="text-sm text-gray-300">{p.description}</div>
                <div className="mt-2 flex gap-2">
                  <Link to={`/projects/${p.id}`} className="text-sky-400 text-sm">Live Preview</Link>
                  <button className="ml-auto bg-transparent border border-white/6 px-3 rounded-md text-sm">Source Code</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}