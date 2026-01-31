import React from "react";

export default function Faculty() {
  const faculty = [
    { id: 1, name: "Dr. Sarah Miller", role: "AI Faculty" },
    { id: 2, name: "Dr. Aman Patel", role: "Systems" }
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Faculty</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {faculty.map(f => (
          <div key={f.id} className="p-4 card">
            <div className="font-medium">{f.name}</div>
            <div className="text-sm text-gray-400">{f.role}</div>
            <div className="mt-2">
              <button className="bg-[#0b1220] px-3 py-2 rounded-md">Message</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}