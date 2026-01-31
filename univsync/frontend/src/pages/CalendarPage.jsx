import React from "react";

export default function CalendarPage() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Calendar & Events</h2>
      <div className="p-4 card">
        <div className="space-y-3">
          <div className="p-3 bg-[#0b1220] rounded-md">
            <div className="font-medium">Database Viva</div>
            <div className="text-xs text-gray-400">Wed 18 — 10:30 AM • Lab 4</div>
          </div>
          <div className="p-3 bg-[#0b1220] rounded-md">
            <div className="font-medium">Career Fair</div>
            <div className="text-xs text-gray-400">Fri 20 — 02:00 PM • Main Hall</div>
          </div>
        </div>
      </div>
    </div>
  );
}