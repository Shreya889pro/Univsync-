import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 card">
          <div className="text-xl font-semibold mb-2">Build Your Future</div>
          <div className="text-sm text-gray-300 mb-4">Your resume is 85% complete. Add your latest project to unlock premium job matches.</div>
          <button className="bg-blue-600 px-4 py-2 rounded-md text-white">Update Resume</button>
        </div>
        <div className="p-6 card">
          <div className="text-sm text-gray-400 mb-3">Quick Career Match</div>
          <ul className="space-y-3">
            <li className="flex items-center justify-between">
              <div>
                <div className="font-medium">Junior Fullstack Dev</div>
                <div className="text-xs text-gray-400">92% Skill Match</div>
              </div>
              <a className="text-sky-400" href="#">Apply</a>
            </li>
            <li className="flex items-center justify-between">
              <div>
                <div className="font-medium">Cloud Architecture Intern</div>
                <div className="text-xs text-gray-400">88% Skill Match</div>
              </div>
              <a className="text-sky-400" href="#">Apply</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-4">
          <div className="p-4 card">
            <div className="flex items-center justify-between mb-3">
              <div className="font-semibold">Activity Feed</div>
              <Link to="/activity" className="text-sky-400 text-sm">View All</Link>
            </div>
            <ul className="space-y-4">
              <li className="p-3 rounded-md bg-[#0b1220]">
                <div className="flex items-center gap-3">
                  <img src="https://i.pravatar.cc/36?u=1" className="w-9 h-9 rounded-full" />
                  <div className="flex-1">
                    <div className="font-medium">Alex Johnson <span className="text-xs text-gray-400">• 2 hours ago</span></div>
                    <div className="text-sm text-gray-300">Shared a new insight on React performance optimization.</div>
                  </div>
                </div>
              </li>
              <li className="p-3 rounded-md bg-[#0b1220]">
                <div className="flex items-center gap-3">
                  <img src="https://i.pravatar.cc/36?u=2" className="w-9 h-9 rounded-full" />
                  <div className="flex-1">
                    <div className="font-medium">Dr. Sarah Miller <span className="text-xs text-gray-400">• 5 hours ago</span></div>
                    <div className="text-sm text-gray-300">Posted new study material for AI Principles module.</div>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <div className="p-6 card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-lg font-semibold">Project Spotlight</div>
                <div className="text-sm text-gray-400">Recruiter Top Pick</div>
              </div>
              <div className="flex items-center gap-3">
                <button className="bg-sky-500 text-white px-3 py-2 rounded-md">Live Preview</button>
                <button className="bg-transparent border border-white/5 px-3 py-2 rounded-md">Repository</button>
              </div>
            </div>
            <div className="flex gap-6 items-center">
              <div className="w-44 h-28 rounded-md bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center text-gray-400">Preview</div>
              <div>
                <div className="font-semibold text-lg">NeuralNet Portfolio Engine</div>
                <div className="text-sm text-gray-300 max-w-xl">An AI-powered portfolio generator using React and TensorFlow.js.</div>
                <div className="mt-3 flex gap-2 text-xs">
                  <span className="px-2 py-1 bg-[#0b1220] rounded-md">React</span>
                  <span className="px-2 py-1 bg-[#0b1220] rounded-md">TensorFlow</span>
                  <span className="px-2 py-1 bg-[#0b1220] rounded-md">Tailwind</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="p-4 card">
            <div className="text-sm text-gray-400">EMERALD LEAGUE</div>
            <div className="mt-3">
              <div className="flex items-center gap-3">
                <img src="https://i.pravatar.cc/40?u=leader1" className="w-10 h-10 rounded-full"/>
                <div className="flex-1">
                  <div className="font-medium">Sarah Chen</div>
                  <div className="text-xs text-gray-400">Top Mock Scorer</div>
                </div>
                <div className="text-sky-400 font-semibold">2,840</div>
              </div>
            </div>
            <hr className="my-3 border-white/5"/>
            <button className="w-full bg-[#111827] py-2 rounded-md">View Full Rankings</button>
          </div>

          <div className="p-4 card">
            <div className="font-semibold mb-2">Smart Calendar</div>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="p-3 bg-[#0b1220] rounded-md">
                <div className="font-medium">Database Viva</div>
                <div className="text-xs text-gray-400">Wed 18 — 10:30 AM • Lab 4</div>
              </div>
              <div className="p-3 bg-[#0b1220] rounded-md">
                <div className="font-medium">Career Fair</div>
                <div className="text-xs text-gray-400">Fri 20 — 02:00 PM • Main Hall</div>
              </div>
            </div>
            <div className="mt-3 text-sm">
              <a className="text-sky-400" href="#">View Full Calendar</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}