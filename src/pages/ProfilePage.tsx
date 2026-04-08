import React from "react";
import { User, Mail, Phone, MapPin, Shield, Edit3, Camera, Bell, Lock, LogOut } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

interface ProfilePageProps {
  role: "worker" | "seeker";
}

interface CommonUserData {
  name: string;
  email: string;
  phone: string;
  location: string;
  joinDate: string;
  avatar: string;
  isVerified: boolean;
}

interface WorkerData extends CommonUserData {
  role: "worker";
  skill: string;
  experience: string;
  completedJobs: number;
  rating: number;
}

interface SeekerData extends CommonUserData {
  role: "seeker";
  activePostings: number;
  totalSpent: string;
  hiredWorkers: number;
}

type UserData = WorkerData | SeekerData;

export default function ProfilePage({ role }: ProfilePageProps) {
  // Mock user data
  const userData: UserData = role === "worker" ? {
    role: "worker",
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+91 98765 43210",
    location: "New Delhi, India",
    joinDate: "March 2024",
    avatar: "https://picsum.photos/seed/user1/200/200",
    isVerified: true,
    skill: "Technician",
    experience: "8 Years",
    completedJobs: 24,
    rating: 4.9,
  } : {
    role: "seeker",
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+91 98765 43210",
    location: "New Delhi, India",
    joinDate: "March 2024",
    avatar: "https://picsum.photos/seed/user1/200/200",
    isVerified: true,
    activePostings: 3,
    totalSpent: "₹12,400",
    hiredWorkers: 5,
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl text-secondary">Account Profile</h1>
          <p className="text-muted">Manage your personal information and preferences</p>
        </div>
        <button className="qhr-btn-secondary py-2.5 px-6 flex items-center gap-2 text-sm">
          <Edit3 size={16} /> Edit Profile
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Profile Sidebar */}
        <div className="space-y-6">
          <div className="qhr-card p-8 flex flex-col items-center text-center space-y-4">
            <div className="relative group">
              <img 
                src={userData.avatar} 
                alt={userData.name} 
                className="w-32 h-32 rounded-3xl object-cover border-4 border-white shadow-xl"
              />
              <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-xl shadow-lg hover:scale-110 transition-transform">
                <Camera size={16} />
              </button>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2">
                <h2 className="text-xl font-bold text-secondary">{userData.name}</h2>
                {userData.isVerified && <Shield size={16} className="text-accent" />}
              </div>
              <p className="text-xs font-bold text-primary uppercase tracking-wider">{role}</p>
            </div>
            
            <div className="w-full pt-4 border-t border-gray-50 grid grid-cols-2 gap-4">
              {userData.role === "worker" ? (
                <>
                  <div className="text-center">
                    <p className="text-lg font-bold text-secondary">{userData.rating}</p>
                    <p className="text-[10px] text-muted font-bold uppercase">Rating</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-secondary">{userData.completedJobs}</p>
                    <p className="text-[10px] text-muted font-bold uppercase">Jobs</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-center">
                    <p className="text-lg font-bold text-secondary">{userData.hiredWorkers}</p>
                    <p className="text-[10px] text-muted font-bold uppercase">Hired</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-secondary">{userData.activePostings}</p>
                    <p className="text-[10px] text-muted font-bold uppercase">Active</p>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="qhr-card p-6 space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/5 text-primary font-bold transition-colors">
              <User size={18} /> Personal Info
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted hover:bg-gray-50 transition-colors font-medium text-left">
              <Bell size={18} /> Notifications
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted hover:bg-gray-50 transition-colors font-medium text-left">
              <Lock size={18} /> Password & Security
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors font-medium text-left">
              <LogOut size={18} /> Sign Out
            </button>
          </div>
        </div>

        {/* Profile Content */}
        <div className="md:col-span-2 space-y-6">
          <div className="qhr-card p-8 space-y-8">
            <section className="space-y-6">
              <h3 className="text-lg text-secondary border-b border-gray-50 pb-4">Personal Details</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-muted uppercase">Full Name</p>
                  <p className="font-medium text-secondary">{userData.name}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-muted uppercase">Email Address</p>
                  <p className="font-medium text-secondary">{userData.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-muted uppercase">Phone Number</p>
                  <p className="font-medium text-secondary">{userData.phone}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-muted uppercase">Current Location</p>
                  <p className="font-medium text-secondary">{userData.location}</p>
                </div>
              </div>
            </section>

            {userData.role === "worker" && (
              <section className="space-y-6">
                <h3 className="text-lg text-secondary border-b border-gray-50 pb-4">Professional Info</h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-muted uppercase">Primary Skill</p>
                    <p className="font-medium text-secondary">{userData.skill}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-muted uppercase">Total Experience</p>
                    <p className="font-medium text-secondary">{userData.experience}</p>
                  </div>
                </div>
              </section>
            )}

            <section className="space-y-6">
              <h3 className="text-lg text-secondary border-b border-gray-50 pb-4">Account Status</h3>
              <div className="flex items-center justify-between p-4 bg-accent/5 border border-accent/10 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent rounded-xl text-white">
                    <Shield size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-secondary">Verified Member</p>
                    <p className="text-xs text-muted">Your account was verified on {userData.joinDate}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-accent uppercase tracking-wider">Active</span>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
