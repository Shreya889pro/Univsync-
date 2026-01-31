import React from "react";

export default function Profile() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">My Profile</h2>
      <div className="p-4 card">
        <div className="flex gap-4 items-center">
          <img src="https://i.pravatar.cc/80?u=profile" className="w-20 h-20 rounded-full" />
          <div>
            <div className="font-semibold">Alex Johnson</div>
            <div className="text-sm text-gray-400">Computer Science</div>
            <div className="mt-3 text-gray-300">Bio: Passionate about ML and web development.</div>
          </div>
        </div>
      </div>
    </div>
  );
}