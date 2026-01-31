import React, { useState } from "react";

export default function ResumeBuilder() {
  const [form, setForm] = useState({ name: "Alex Johnson", title: "Computer Science", summary: "A motivated student..." });

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Resume Builder</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 card">
          <div className="space-y-3">
            <input className="w-full p-2 bg-[#061017] rounded-md" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} />
            <input className="w-full p-2 bg-[#061017] rounded-md" value={form.title} onChange={(e)=>setForm({...form, title:e.target.value})} />
            <textarea className="w-full p-2 bg-[#061017] rounded-md" value={form.summary} onChange={(e)=>setForm({...form, summary:e.target.value})} rows={6}/>
            <div className="flex gap-2">
              <button className="bg-blue-600 px-3 py-2 rounded-md">Save</button>
              <button className="bg-transparent border border-white/6 px-3 py-2 rounded-md">Download PDF</button>
            </div>
          </div>
        </div>

        <div className="p-4 card">
          <div className="text-lg font-semibold">{form.name}</div>
          <div className="text-sm text-gray-300">{form.title}</div>
          <div className="mt-3 text-gray-300">{form.summary}</div>
        </div>
      </div>
    </div>
  );
}