import { useState } from "react";
import { Calendar, MapPin, Clock, MoreVertical, MessageSquare, Star, XCircle, CheckCircle } from "lucide-react";
import { cn } from "@/src/lib/utils";

const TABS = ["Active", "Completed", "Cancelled"];

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState("Active");

  const bookings = [
    { id: "1", worker: "Ravi Kumar", job: "AC Repair", date: "Today, 3:00 PM", status: "accepted", amount: 800, image: "https://picsum.photos/seed/ravi/100/100" },
    { id: "2", worker: "Anita Singh", job: "House Cleaning", date: "Tomorrow, 10:00 AM", status: "pending", amount: 1200, image: "https://picsum.photos/seed/anita/100/100" },
    { id: "3", worker: "Suresh Das", job: "Garden Maintenance", date: "Apr 12, 9:00 AM", status: "completed", amount: 1500, image: "https://picsum.photos/seed/suresh/100/100" },
    { id: "4", worker: "Priya Devi", job: "Daily Labor", date: "Apr 10, 8:00 AM", status: "cancelled", amount: 500, image: "https://picsum.photos/seed/priya/100/100" },
  ];

  const filteredBookings = bookings.filter(b => {
    if (activeTab === "Active") return ["pending", "accepted", "in_progress"].includes(b.status);
    if (activeTab === "Completed") return b.status === "completed";
    if (activeTab === "Cancelled") return b.status === "cancelled";
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl text-secondary">My Bookings</h1>
        <div className="flex bg-white p-1 rounded-xl border border-gray-100">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-6 py-2 rounded-lg text-sm font-bold transition-all",
                activeTab === tab ? "bg-secondary text-white shadow-md" : "text-muted hover:text-secondary"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6">
        {filteredBookings.map((booking) => (
          <BookingCard key={booking.id} booking={booking} />
        ))}

        {filteredBookings.length === 0 && (
          <div className="py-20 text-center space-y-4 bg-white rounded-3xl border border-dashed border-gray-200">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-muted">
              <Calendar size={32} />
            </div>
            <h3 className="text-xl font-bold text-secondary">No {activeTab.toLowerCase()} bookings</h3>
            <p className="text-muted">You don't have any bookings in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function BookingCard({ booking }: any) {
  const statusColors = {
    pending: "bg-yellow-500/10 text-yellow-600",
    accepted: "bg-blue-500/10 text-blue-600",
    in_progress: "bg-orange-500/10 text-orange-600",
    completed: "bg-accent/10 text-accent",
    cancelled: "bg-gray-500/10 text-gray-600",
  };

  return (
    <div className="qhr-card p-6 hover:border-primary transition-all group">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex items-start gap-4 flex-1">
          <img 
            src={booking.image} 
            alt={booking.worker} 
            className="w-16 h-16 rounded-2xl object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-secondary group-hover:text-primary transition-colors">{booking.job}</h3>
              <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg", statusColors[booking.status as keyof typeof statusColors])}>
                {booking.status.replace("_", " ")}
              </span>
            </div>
            <p className="text-sm font-medium text-secondary">with {booking.worker}</p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-muted uppercase tracking-wider">
                <Calendar size={14} className="text-primary" />
                {booking.date}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-muted uppercase tracking-wider">
                <Clock size={14} className="text-primary" />
                2 Hours
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-row md:flex-col justify-between items-center md:items-end gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-gray-50">
          <div className="text-right">
            <p className="text-xs font-bold text-muted uppercase tracking-wider">Agreed Rate</p>
            <p className="text-2xl font-bold text-secondary">₹{booking.amount}</p>
          </div>
          
          <div className="flex gap-2">
            <button className="p-3 rounded-xl border border-gray-100 text-secondary hover:border-primary hover:text-primary transition-colors">
              <MessageSquare size={20} />
            </button>
            {booking.status === "completed" ? (
              <button className="qhr-btn-primary py-3 px-6 text-xs flex items-center gap-2">
                <Star size={16} /> Leave Review
              </button>
            ) : booking.status === "pending" || booking.status === "accepted" ? (
              <button className="px-6 py-3 rounded-xl border border-red-100 text-red-500 text-xs font-bold hover:bg-red-50 transition-colors">
                Cancel
              </button>
            ) : (
              <button className="qhr-btn-primary py-3 px-6 text-xs">
                View Details
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
