import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { Mail, Lock, User, Phone, ArrowRight, CheckCircle } from "lucide-react";

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get("role") === "worker" ? "worker" : "seeker";
  const [role, setRole] = useState<"worker" | "seeker">(initialRole);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Firebase Auth logic will go here
    setTimeout(() => {
      setIsLoading(false);
      alert("Registration logic coming soon!");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="text-3xl font-heading font-extrabold inline-block mb-4">
            <span className="text-primary">Quick</span>
            <span className="text-secondary">HR</span>
          </Link>
          <h1 className="text-3xl font-bold text-secondary">Create Account</h1>
          <p className="text-muted mt-2">Join the community today</p>
        </div>

        <div className="qhr-card p-0 overflow-hidden">
          {/* Role Tabs */}
          <div className="flex border-b border-gray-100">
            <button 
              onClick={() => setRole("seeker")}
              className={`flex-1 py-4 text-sm font-bold transition-colors ${role === "seeker" ? "text-primary border-b-2 border-primary bg-primary/5" : "text-muted hover:text-secondary"}`}
            >
              I need Help
            </button>
            <button 
              onClick={() => setRole("worker")}
              className={`flex-1 py-4 text-sm font-bold transition-colors ${role === "worker" ? "text-primary border-b-2 border-primary bg-primary/5" : "text-muted hover:text-secondary"}`}
            >
              I want to Work
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            <div className="space-y-1">
              <label className="text-xs font-bold text-secondary uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input 
                  required
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full bg-background border border-gray-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-secondary uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input 
                  required
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full bg-background border border-gray-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-secondary uppercase tracking-wider">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input 
                  required
                  type="tel" 
                  placeholder="10-digit number" 
                  className="w-full bg-background border border-gray-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-secondary uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input 
                  required
                  type="password" 
                  placeholder="Min. 8 characters" 
                  className="w-full bg-background border border-gray-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <button 
              disabled={isLoading}
              type="submit" 
              className="w-full qhr-btn-primary py-4 flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Register as {role === "worker" ? "Worker" : "Seeker"} <ArrowRight size={18} /></>
              )}
            </button>
          </form>
        </div>

        <p className="text-center mt-8 text-muted">
          Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Login here</Link>
        </p>
      </motion.div>
    </div>
  );
}
