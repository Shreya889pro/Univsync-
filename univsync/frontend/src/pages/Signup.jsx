import React, { useState } from "react";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const handle = (e) => { e.preventDefault(); alert("Demo: signup not implemented. Use backend or Supabase auth."); };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Sign Up</h2>
      <form className="p-4 card" onSubmit={handle}>
        <input className="w-full p-2 mb-3 bg-[#061017] rounded-md" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full p-2 mb-3 bg-[#061017] rounded-md" placeholder="Password" value={pw} onChange={e=>setPw(e.target.value)} />
        <button type="submit" className="bg-blue-600 px-4 py-2 rounded-md">Create Account</button>
      </form>
    </div>
  );
}