import { useParams, Link } from "react-router-dom";
import { Star, MapPin, Briefcase, Shield, CheckCircle, MessageSquare, Calendar, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

export default function WorkerPublicProfile() {
  const { id } = useParams();

  // Mock data
  const worker = {
    id: id,
    name: "Ravi Kumar",
    skill: "Technician",
    rating: 4.9,
    jobs: 24,
    distance: 1.2,
    image: "https://picsum.photos/seed/ravi/400/500",
    isLive: true,
    bio: "Professional AC and refrigerator technician with over 8 years of experience. I provide fast, reliable, and affordable services in New Delhi and surrounding areas. Specializing in all major brands.",
    experience: 8,
    city: "New Delhi",
    skills: ["AC Repair", "Refrigerator Service", "Washing Machine Repair", "Electrical Fix", "Microwave Repair"],
    reviews: [
      { id: "1", user: "Amit S.", rating: 5, comment: "Excellent service! Ravi was on time and fixed my AC quickly. Highly recommended.", date: "2 days ago" },
      { id: "2", user: "Priya P.", rating: 4, comment: "Very professional and knowledgeable. A bit expensive but worth it.", date: "1 week ago" },
      { id: "3", user: "Suresh K.", rating: 5, comment: "Best technician I've hired so far. Very polite and efficient.", date: "2 weeks ago" },
    ]
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-24">
      {/* Back Button */}
      <Link to="/search" className="inline-flex items-center gap-2 text-muted hover:text-primary font-bold transition-colors">
        <ArrowLeft size={18} /> Back to Search
      </Link>

      {/* Hero Section */}
      <div className="qhr-card p-0 overflow-hidden">
        <div className="relative h-48 bg-secondary">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
        </div>
        <div className="px-8 pb-8 relative">
          <div className="flex flex-col md:flex-row gap-6 -mt-16 items-end md:items-center">
            <div className="relative">
              <img 
                src={worker.image} 
                alt={worker.name} 
                className="w-32 h-32 rounded-2xl object-cover border-4 border-white shadow-lg"
                referrerPolicy="no-referrer"
              />
              {worker.isLive && (
                <div className="absolute -bottom-2 -right-2 bg-accent text-white px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm animate-pulse border-2 border-white">
                  Live
                </div>
              )}
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl text-secondary">{worker.name}</h1>
                <div className="bg-accent/10 px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-accent">
                  <Shield size={12} /> Verified
                </div>
              </div>
              <p className="text-muted font-medium flex items-center gap-2">
                {worker.skill} • <MapPin size={14} className="text-primary" /> {worker.city}
              </p>
              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-1 text-sm font-bold text-secondary">
                  <Star size={16} className="text-yellow-500 fill-yellow-500" />
                  {worker.rating} <span className="text-muted font-medium">({worker.jobs} jobs)</span>
                </div>
                <div className="flex items-center gap-1 text-sm font-bold text-secondary">
                  <Briefcase size={16} className="text-primary" />
                  {worker.experience} Years Exp.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* Bio */}
          <section className="space-y-4">
            <h2 className="text-xl text-secondary">About</h2>
            <p className="text-muted leading-relaxed">{worker.bio}</p>
          </section>

          {/* Skills */}
          <section className="space-y-4">
            <h2 className="text-xl text-secondary">Skills & Expertise</h2>
            <div className="flex flex-wrap gap-2">
              {worker.skills.map((s) => (
                <span key={s} className="px-4 py-2 bg-white border border-gray-100 rounded-xl text-sm font-medium text-secondary">
                  {s}
                </span>
              ))}
            </div>
          </section>

          {/* Reviews */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl text-secondary">Reviews</h2>
              <div className="flex items-center gap-1 text-sm font-bold text-secondary">
                <Star size={16} className="text-yellow-500 fill-yellow-500" />
                {worker.rating} Avg Rating
              </div>
            </div>
            
            <div className="space-y-4">
              {worker.reviews.map((review) => (
                <div key={review.id} className="qhr-card p-6 space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                        {review.user[0]}
                      </div>
                      <div>
                        <p className="font-bold text-secondary">{review.user}</p>
                        <p className="text-[10px] text-muted font-medium uppercase tracking-wider">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={12} 
                          className={cn(i < review.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-200")} 
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted text-sm leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
            <button className="w-full py-3 text-sm font-bold text-primary hover:underline">View All Reviews</button>
          </section>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-6">
          <div className="qhr-card p-6 sticky top-24 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-bold text-muted uppercase tracking-wider">Service Rate</p>
              <p className="text-3xl font-bold text-secondary">₹500 <span className="text-sm font-medium text-muted">/ visit</span></p>
            </div>

            <div className="space-y-3">
              <button className="w-full qhr-btn-primary py-4 flex items-center justify-center gap-2">
                <Calendar size={18} /> Book Now
              </button>
              <button className="w-full qhr-btn-secondary py-4 flex items-center justify-center gap-2 bg-secondary text-white">
                <MessageSquare size={18} /> Message
              </button>
            </div>

            <div className="pt-6 border-t border-gray-50 space-y-4">
              <div className="flex items-center gap-3 text-sm text-muted">
                <CheckCircle size={16} className="text-accent" />
                <span>Verified ID & Documents</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted">
                <CheckCircle size={16} className="text-accent" />
                <span>Background Checked</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted">
                <CheckCircle size={16} className="text-accent" />
                <span>QuickHR Insured</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
