import React from "react";
import { motion } from "motion/react";
import { Briefcase, Star, IndianRupee, Clock, CheckCircle, ArrowRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

export default function WorkerDashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl text-secondary">Hi Ravi 👋</h1>
          <p className="text-muted">Here's what's happening with your work today.</p>
        </div>
        <div className="flex items-center gap-3 bg-accent/10 px-4 py-2 rounded-xl border border-accent/20">
          <div className="w-3 h-3 bg-accent rounded-full animate-pulse" />
          <span className="text-sm font-bold text-accent uppercase tracking-wider">You are Live</span>
          <button className="text-xs font-bold text-secondary hover:underline ml-2">Go Offline</button>
        </div>
      </div>

      {/* Profile Completion Banner */}
      <div className="bg-primary rounded-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
        <div className="relative z-10 space-y-2">
          <h3 className="text-xl font-bold">Complete your profile</h3>
          <p className="text-white/80 text-sm">Workers with 100% complete profiles get 3x more bookings.</p>
          <div className="w-full bg-white/20 h-2 rounded-full mt-4">
            <div className="bg-white h-full rounded-full w-[70%]" />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-white/60">70% Complete</p>
        </div>
        <button className="bg-white text-primary px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors relative z-10">
          Finish Setup
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<Briefcase size={20} />} label="Total Jobs" value="24" color="bg-blue-500" />
        <StatCard icon={<Star size={20} />} label="Avg Rating" value="4.9" color="bg-yellow-500" />
        <StatCard icon={<IndianRupee size={20} />} label="Earnings" value="₹12,450" color="bg-accent" />
        <StatCard icon={<Clock size={20} />} label="Pending" value="3" color="bg-orange-500" />
      </div>

      {/* Recent Bookings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl text-secondary">Recent Bookings</h2>
          <button className="text-sm font-bold text-primary hover:underline">View All</button>
        </div>
        
        <div className="grid gap-4">
          <BookingItem 
            seeker="Amit Sharma" 
            job="AC Repair" 
            date="Today, 3:00 PM" 
            status="pending" 
            amount={800} 
          />
          <BookingItem 
            seeker="Priya Patel" 
            job="Electrical Fix" 
            date="Yesterday" 
            status="completed" 
            amount={1200} 
          />
          <BookingItem 
            seeker="Rahul Verma" 
            job="Fan Installation" 
            date="2 days ago" 
            status="completed" 
            amount={500} 
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: string, color: string }) {
  return (
    <div className="qhr-card p-5 flex flex-col gap-4">
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white", color)}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-muted uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-bold text-secondary">{value}</p>
      </div>
    </div>
  );
}

function BookingItem({ seeker, job, date, status, amount }: { seeker: string, job: string, date: string, status: string, amount: number }) {
  const statusColors = {
    pending: "bg-yellow-500/10 text-yellow-600",
    accepted: "bg-blue-500/10 text-blue-600",
    in_progress: "bg-orange-500/10 text-orange-600",
    completed: "bg-accent/10 text-accent",
    cancelled: "bg-gray-500/10 text-gray-600",
  };

  return (
    <div className="qhr-card p-4 flex items-center justify-between hover:border-primary transition-colors cursor-pointer group">
      <div className="flex items-center gap-4">
        <img 
          src={`https://picsum.photos/seed/${seeker}/100/100`} 
          alt={seeker} 
          className="w-12 h-12 rounded-xl object-cover"
          referrerPolicy="no-referrer"
        />
        <div>
          <h4 className="font-bold text-secondary group-hover:text-primary transition-colors">{job}</h4>
          <p className="text-xs text-muted font-medium">{seeker} • {date}</p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg", statusColors[status as keyof typeof statusColors])}>
          {status.replace("_", " ")}
        </span>
        <p className="font-bold text-secondary">₹{amount}</p>
      </div>
    </div>
  );
}
