import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../lib/api";

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    API.get(`/api/projects/${id}`).then(res => setProject(res.data.data?.[0])).catch(() => {
      setProject({ id, title: "NeuralNet Portfolio Engine", description: "Demo project description", sync_score: 92 });
    });
  }, [id]);

  if (!project) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">{project.title}</h2>
      <div className="p-4 card">
        <div className="text-gray-300">{project.description}</div>
        <div className="mt-3 text-sm text-gray-400">Sync Score: {project.sync_score}</div>
        <div className="mt-3 flex gap-2">
          <button className="bg-blue-600 px-3 py-2 rounded-md">Live Preview</button>
          <button className="bg-transparent border border-white/6 px-3 py-2 rounded-md">Source Code</button>
        </div>
      </div>
    </div>
  );
}