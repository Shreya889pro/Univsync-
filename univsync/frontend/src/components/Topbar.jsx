import React from "react";

export default function Topbar() {
  return (
    <div className="flex items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-semibold">Univsync Command Center</h1>
        <div className="hidden md:block">
          <input className="bg-[#0f1724] px-3 py-2 rounded-md text-sm w-96 outline-none" placeholder="Search for courses, jobs, or mentors..." />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="bg-[#0f1724] px-3 py-2 rounded-md text-sm">Notifications</button>
        <button className="bg-green-600 px-3 py-2 rounded-md text-sm">AI Copilot: Online</button>
      </div>
    </div>
  );
}
