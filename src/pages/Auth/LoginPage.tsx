import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Mail, Lock, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Firebase Auth logic will go here
    setTimeout(() => {
      setIsLoading(false);
      alert("Login logic coming soon!");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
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
          <h1 className="text-3xl font-bold text-secondary">Welcome Back</h1>
          <p className="text-muted mt-2">Login to manage your account</p>
        </div>

        <div className="qhr-card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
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
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-secondary uppercase tracking-wider">Password</label>
                <Link to="/forgot-password" size="sm" className="text-xs font-bold text-primary hover:underline">Forgot?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input 
                  required
                  type="password" 
                  placeholder="••••••••" 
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
                <>Login <ArrowRight size={18} /></>
              )}
            </button>
          </form>
        </div>

        <p className="text-center mt-8 text-muted">
          Don't have an account? <Link to="/register" className="text-primary font-bold hover:underline">Register now</Link>
        </p>
      </motion.div>
    </div>
  );
}
