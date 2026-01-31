import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Activity from "./pages/Activity";
import MockTest from "./pages/MockTest";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import ResumeBuilder from "./pages/ResumeBuilder";
import CareerHub from "./pages/CareerHub";
import Faculty from "./pages/Faculty";
import Settings from "./pages/Settings";
import Leaderboard from "./pages/Leaderboard";
import CalendarPage from "./pages/CalendarPage";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

export default function App() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 p-6">
        <Topbar />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/activity" element={<Activity />} />
          <Route path="/mock-test" element={<MockTest />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/resume" element={<ResumeBuilder />} />
          <Route path="/career" element={<CareerHub />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </div>
  );
}