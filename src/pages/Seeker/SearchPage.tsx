import { useState } from "react";
import { Search, MapPin, Filter, Star, ArrowRight, SlidersHorizontal, X, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";
import { Link } from "react-router-dom";

const CATEGORIES = ["All", "Technician", "Agriculture", "Housekeeping", "Laborer", "Driver", "Plumber", "Electrician"];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [radius, setRadius] = useState(10);

  const workers = [
    { id: "1", name: "Ravi Kumar", skill: "Technician", rating: 4.9, jobs: 24, distance: 1.2, image: "https://picsum.photos/seed/ravi/400/500", isLive: true },
    { id: "2", name: "Anita Singh", skill: "Housekeeping", rating: 4.8, jobs: 42, distance: 2.5, image: "https://picsum.photos/seed/anita/400/500", isLive: false },
    { id: "3", name: "Suresh Das", skill: "Agriculture", rating: 4.7, jobs: 18, distance: 3.8, image: "https://picsum.photos/seed/suresh/400/500", isLive: true },
    { id: "4", name: "Priya Devi", skill: "Laborer", rating: 4.9, jobs: 31, distance: 0.8, image: "https://picsum.photos/seed/priya/400/500", isLive: true },
    { id: "5", name: "Amit Patel", skill: "Electrician", rating: 4.6, jobs: 15, distance: 5.2, image: "https://picsum.photos/seed/amit/400/500", isLive: false },
    { id: "6", name: "Sunita Verma", skill: "Housekeeping", rating: 4.7, jobs: 28, distance: 4.1, image: "https://picsum.photos/seed/sunita/400/500", isLive: true },
  ];

  return (
    <div className="space-y-8">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2">
          <Search className="text-primary ml-3" size={20} />
          <input 
            type="text" 
            placeholder="Search by skill or name..." 
            className="flex-1 bg-transparent border-none outline-none py-2 text-secondary font-medium"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="md:w-64 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2">
          <MapPin className="text-primary ml-3" size={20} />
          <input 
            type="text" 
            placeholder="Location" 
            className="flex-1 bg-transparent border-none outline-none py-2 text-secondary font-medium"
            defaultValue="New Delhi"
          />
        </div>
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            "p-4 rounded-2xl border transition-all flex items-center justify-center gap-2 font-bold",
            showFilters ? "bg-secondary text-white border-secondary" : "bg-white text-secondary border-gray-100 hover:border-primary"
          )}
        >
          <SlidersHorizontal size={20} />
          <span className="hidden md:inline">Filters</span>
        </button>
      </div>

      {/* Categories */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border",
              selectedCategory === cat 
                ? "bg-primary text-white border-primary shadow-lg shadow-primary/20" 
                : "bg-white text-muted border-gray-100 hover:border-primary hover:text-primary"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-6">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-4">
                  <label className="text-sm font-bold text-secondary uppercase tracking-wider">Search Radius ({radius}km)</label>
                  <input 
                    type="range" 
                    min="1" 
                    max="50" 
                    value={radius} 
                    onChange={(e) => setRadius(parseInt(e.target.value))}
                    className="w-full accent-primary"
                  />
                  <div className="flex justify-between text-xs font-bold text-muted">
                    <span>1km</span>
                    <span>50km</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-bold text-secondary uppercase tracking-wider">Minimum Rating</label>
                  <div className="flex gap-2">
                    {[3, 4, 4.5].map((r) => (
                      <button key={r} className="flex-1 py-2 rounded-xl border border-gray-100 text-sm font-bold text-secondary hover:border-primary hover:text-primary transition-colors">
                        {r}+ ⭐
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-bold text-secondary uppercase tracking-wider">Sort By</label>
                  <select className="w-full bg-background border border-gray-100 rounded-xl py-2 px-4 outline-none focus:border-primary font-medium text-secondary">
                    <option>Nearest First</option>
                    <option>Top Rated</option>
                    <option>Most Experienced</option>
                  </select>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-50">
                <button onClick={() => setShowFilters(false)} className="px-6 py-2 text-sm font-bold text-muted hover:text-secondary">Reset</button>
                <button className="qhr-btn-primary py-2 px-8 text-sm">Apply Filters</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {workers.map((worker) => (
          <WorkerResultCard key={worker.id} worker={worker} />
        ))}
      </div>

      {/* Empty State */}
      {workers.length === 0 && (
        <div className="py-20 text-center space-y-4">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-muted">
            <Search size={40} />
          </div>
          <h3 className="text-xl font-bold text-secondary">No workers found</h3>
          <p className="text-muted max-w-xs mx-auto">Try adjusting your filters or increasing the search radius.</p>
          <button className="text-primary font-bold hover:underline">Clear all filters</button>
        </div>
      )}
    </div>
  );
}

function WorkerResultCard({ worker }: any) {
  return (
    <div className="qhr-card p-0 overflow-hidden group hover:shadow-hover transition-all flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={worker.image} 
          alt={worker.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2 items-end">
          <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-secondary shadow-sm">
            <Star size={12} className="text-yellow-500 fill-yellow-500" />
            {worker.rating}
          </div>
          {worker.isLive && (
            <div className="bg-accent text-white px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm animate-pulse">
              Live
            </div>
          )}
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-secondary/80 to-transparent text-white">
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/70">{worker.skill}</p>
          <h4 className="text-lg font-bold">{worker.name}</h4>
        </div>
      </div>
      
      <div className="p-4 space-y-4 flex-1 flex flex-col">
        <div className="flex justify-between items-center text-xs font-bold text-muted uppercase tracking-wider">
          <div className="flex items-center gap-1">
            <MapPin size={14} className="text-primary" />
            {worker.distance} km away
          </div>
          <div className="flex items-center gap-1">
            <CheckCircle size={14} className="text-accent" />
            {worker.jobs} jobs
          </div>
        </div>

        <div className="flex gap-2 pt-2 mt-auto">
          <Link to={`/worker/${worker.id}`} className="flex-1 py-3 rounded-xl border border-gray-100 text-xs font-bold text-secondary text-center hover:border-primary hover:text-primary transition-colors">
            Profile
          </Link>
          <button className="flex-1 qhr-btn-primary py-3 text-xs">
            Hire Now
          </button>
        </div>
      </div>
    </div>
  );
}
