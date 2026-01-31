import React from "react";
import { Link } from "react-router-dom";

export default function MockTest() {
  const tests = [
    { id: "t1", title: "FAANG Prep: Algorithms", difficulty: "Advanced", duration: 90 },
    { id: "t2", title: "Cloud Architecture Hub", difficulty: "Intermediate", duration: 45 }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Mock Test Hub</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {tests.map(t => (
          <div key={t.id} className="p-4 card">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{t.title}</div>
                <div className="text-xs text-gray-400">{t.difficulty} • {t.duration} mins</div>
              </div>
              <div>
                <Link to={`/mock-test/${t.id}`} className="bg-blue-600 px-3 py-2 rounded-md">Attempt Test</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}