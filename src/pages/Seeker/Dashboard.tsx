import { Search, MapPin, Briefcase, Star, ArrowRight, Clock, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/src/lib/utils";

export default function SeekerDashboard() {
  return (
    <div className="space-y-8">
      {/* Search Hero */}
      <div className="bg-secondary rounded-[32px] p-8 md:p-12 text-white relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/20 rounded-full -mb-32 -mr-32 blur-3xl" />
        <div className="relative z-10 max-w-xl">
          <h1 className="text-3xl md:text-4xl mb-6">Find Help Near You</h1>
          <div className="bg-white p-2 rounded-2xl flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center gap-2 px-4 py-3 border-b md:border-b-0 md:border-r border-gray-100">
              <Search className="text-primary" size={20} />
              <input 
                type="text" 
                placeholder="What help do you need?" 
                className="bg-transparent border-none outline-none w-full text-secondary font-medium placeholder:text-muted"
              />
            </div>
            <button className="qhr-btn-primary whitespace-nowrap">
              Search Workers
            </button>
          </div>
        </div>
      </div>

      {/* Quick Categories */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        <CategoryItem icon="🔧" label="Technician" />
        <CategoryItem icon="🌾" label="Agriculture" />
        <CategoryItem icon="🏠" label="Housekeeping" />
        <CategoryItem icon="👷" label="Laborer" />
        <CategoryItem icon="🚗" label="Driver" />
      </div>

      {/* Stats & Active Bookings */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl text-secondary">My Active Bookings</h2>
            <Link to="/bookings" className="text-sm font-bold text-primary hover:underline">View All</Link>
          </div>

          <div className="grid gap-4">
            <ActiveBookingItem 
              worker="Ravi Kumar" 
              job="AC Repair" 
              status="accepted" 
              time="Today, 3:00 PM" 
            />
            <ActiveBookingItem 
              worker="Anita Singh" 
              job="House Cleaning" 
              status="in_progress" 
              time="Started 20m ago" 
            />
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl text-secondary">Your Stats</h2>
          <div className="grid gap-4">
            <div className="qhr-card p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-600">
                <Briefcase size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-secondary">12</p>
                <p className="text-xs font-bold text-muted uppercase tracking-wider">Jobs Completed</p>
              </div>
            </div>
            <div className="qhr-card p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
                <Star size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-secondary">4.8</p>
                <p className="text-xs font-bold text-muted uppercase tracking-wider">Avg Rating Given</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CategoryItem({ icon, label }: { icon: string, label: string }) {
  return (
    <Link to={`/search?category=${label}`} className="qhr-card p-4 flex flex-col items-center gap-2 hover:border-primary transition-colors group">
      <span className="text-3xl group-hover:scale-110 transition-transform">{icon}</span>
      <span className="text-xs font-bold text-secondary">{label}</span>
    </Link>
  );
}

function ActiveBookingItem({ worker, job, status, time }: { worker: string, job: string, status: string, time: string }) {
  const statusColors = {
    accepted: "bg-blue-500/10 text-blue-600",
    in_progress: "bg-orange-500/10 text-orange-600",
  };

  return (
    <div className="qhr-card p-4 flex items-center justify-between group hover:border-primary transition-colors cursor-pointer">
      <div className="flex items-center gap-4">
        <img 
          src={`https://picsum.photos/seed/${worker}/100/100`} 
          alt={worker} 
          className="w-12 h-12 rounded-xl object-cover"
          referrerPolicy="no-referrer"
        />
        <div>
          <h4 className="font-bold text-secondary group-hover:text-primary transition-colors">{job}</h4>
          <p className="text-xs text-muted font-medium">{worker} • {time}</p>
        </div>
      </div>
      <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg", statusColors[status as keyof typeof statusColors])}>
        {status.replace("_", " ")}
      </span>
    </div>
  );
}
