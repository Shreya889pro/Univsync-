import React, { useEffect, useState } from "react";
import API from "../lib/api";

export default function Leaderboard() {
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    API.get("/api/leaderboard").then(res => setLeaders(res.data.data || [])).catch(() => {
      setLeaders([{ id: 1, full_name: "Sarah Chen", sync_points: 2840 }, { id: 2, full_name: "Michael Ross", sync_points: 2615 }]);
    });
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Leaderboard</h2>
      <div className="p-4 card">
        <ol className="space-y-2">
          {leaders.map(l => (
            <li key={l.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={`https://i.pravatar.cc/40?u=${l.id}`} className="w-10 h-10 rounded-full" />
                <div>
                  <div className="font-medium">{l.full_name}</div>
                </div>
              </div>
              <div className="text-sky-400 font-semibold">{l.sync_points}</div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}