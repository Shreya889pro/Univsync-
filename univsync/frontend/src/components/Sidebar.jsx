import React from "react";
import { NavLink } from "react-router-dom";

const items = [
  ["Dashboard", "/dashboard"],
  ["Activity", "/activity"],
  ["Mock Test", "/mock-test"],
  ["My Projects", "/projects"],
  ["Resume Builder", "/resume"],
  ["Career Hub", "/career"],
  ["Faculty", "/faculty"],
  ["Settings", "/settings"]
];

export default function Sidebar() {
  return (
    <aside className="w-72 min-h-screen p-6 bg-[#07101a] border-r border-white/3 hidden lg:block">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-md bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center text-white font-bold">U</div>
        <div>
          <div className="font-semibold text-white">Univsync</div>
          <div className="text-xs text-gray-400">Academic & Career Hub</div>
        </div>
      </div>

      <nav className="space-y-2 text-sm">
        {items.map(([label, path]) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              "block p-3 rounded-md " + (isActive ? "bg-[#0f1724] text-white" : "hover:bg-[#0f1724] text-gray-300")
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="absolute bottom-8 left-6 right-6">
        <div className="flex items-center gap-3 p-3 rounded-md card">
          <img src="https://i.pravatar.cc/40?u=alex" alt="avatar" className="w-10 h-10 rounded-full" />
          <div>
            <div className="text-sm font-medium">Alex Johnson</div>
            <div className="text-xs text-gray-400">Computer Science</div>
          </div>
        </div>
      </div>
    </aside>
  );
}