import React from "react";

export default function CareerHub() {
  const jobs = [
    { id: "j1", title: "Junior Fullstack Dev", company: "Acme Inc.", match: 92 },
    { id: "j2", title: "Cloud Intern", company: "CloudCo", match: 88 }
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Career Hub</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {jobs.map(j=>(
          <div key={j.id} className="p-4 card">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{j.title}</div>
                <div className="text-xs text-gray-400">{j.company}</div>
              </div>
              <div className="text-sm text-gray-300">{j.match}% match</div>
            </div>
            <div className="mt-3">
              <button className="bg-blue-600 px-3 py-2 rounded-md">Apply</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}