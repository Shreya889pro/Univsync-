import React from "react";

export default function Settings() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Settings</h2>
      <div className="p-4 card">
        <div className="space-y-3">
          <div>
            <div className="text-sm text-gray-400">Notification preferences</div>
            <div className="mt-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span className="text-sm">Email notifications</span>
              </label>
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-400">Account</div>
            <button className="mt-2 bg-[#0b1220] px-3 py-2 rounded-md">Edit Profile</button>
          </div>
        </div>
      </div>
    </div>
  );
}