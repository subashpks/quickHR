/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/Auth/LoginPage";
import RegisterPage from "./pages/Auth/RegisterPage";
import DashboardLayout from "./components/DashboardLayout";
import WorkerDashboard from "./pages/Worker/Dashboard";
import SeekerDashboard from "./pages/Seeker/Dashboard";
import SearchPage from "./pages/Seeker/SearchPage";
import WorkerPublicProfile from "./pages/Worker/PublicProfile";
import BookingsPage from "./pages/BookingsPage";
import MessagesPage from "./pages/MessagesPage";
import WorkerProfileSetup from "./pages/Worker/ProfileSetup";
import ProfilePage from "./pages/ProfilePage";
import { useState } from "react";

export default function App() {
  // Mock auth state for now
  const [user, setUser] = useState<{ role: "worker" | "seeker" } | null>(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Protected Routes */}
        <Route 
          path="/dashboard" 
          element={
            user ? (
              <DashboardLayout role={user.role}>
                {user.role === "worker" ? <WorkerDashboard /> : <SeekerDashboard />}
              </DashboardLayout>
            ) : (
              <Navigate to="/login" />
            )
          } 
        />

        <Route 
          path="/search" 
          element={
            <DashboardLayout role="seeker">
              <SearchPage />
            </DashboardLayout>
          } 
        />

        <Route 
          path="/worker/:id" 
          element={
            <DashboardLayout role="seeker">
              <WorkerPublicProfile />
            </DashboardLayout>
          } 
        />

        <Route 
          path="/bookings" 
          element={
            <DashboardLayout role={user?.role || "seeker"}>
              <BookingsPage />
            </DashboardLayout>
          } 
        />

        <Route 
          path="/messages" 
          element={
            <DashboardLayout role={user?.role || "seeker"}>
              <MessagesPage />
            </DashboardLayout>
          } 
        />

        <Route 
          path="/profile" 
          element={
            <DashboardLayout role={user?.role || "seeker"}>
              <ProfilePage role={user?.role || "seeker"} />
            </DashboardLayout>
          } 
        />

        <Route 
          path="/profile/setup" 
          element={
            <DashboardLayout role="worker">
              <WorkerProfileSetup />
            </DashboardLayout>
          } 
        />

        {/* Temporary routes for development viewing */}
        <Route 
          path="/dev/worker" 
          element={
            <DashboardLayout role="worker">
              <WorkerDashboard />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/dev/seeker" 
          element={
            <DashboardLayout role="seeker">
              <SeekerDashboard />
            </DashboardLayout>
          } 
        />
      </Routes>
    </Router>
  );
}
