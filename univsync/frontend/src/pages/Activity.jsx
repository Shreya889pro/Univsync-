import React, { useState } from "react";

export default function Activity() {
  const [posts] = useState([
    { id: 1, author: "Alex Johnson", text: "Shared a new insight on React performance optimization.", time: "2 hours ago" },
    { id: 2, author: "Dr. Sarah Miller", text: "Posted new study material for AI Principles module.", time: "5 hours ago" }
  ]);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Activity Feed</h2>

      <div className="p-4 card">
        <textarea placeholder="What's on your mind?" className="w-full bg-transparent outline-none resize-none h-20 text-gray-200 p-2"></textarea>
        <div className="flex justify-end mt-2">
          <button className="bg-blue-600 px-4 py-2 rounded-md">Post</button>
        </div>
      </div>

      <div className="p-4 card">
        <ul className="space-y-4">
          {posts.map(p => (
            <li key={p.id} className="p-3 rounded-md bg-[#0b1220]">
              <div className="font-medium">{p.author} <span className="text-xs text-gray-400">• {p.time}</span></div>
              <div className="text-sm text-gray-300 mt-1">{p.text}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}