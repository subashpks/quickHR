import React, { useState } from "react";
import { motion } from "motion/react";
import { Search, MapPin, Shield, Star, CheckCircle, ArrowRight, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-heading font-extrabold">
                <span className="text-primary">Quick</span>
                <span className="text-secondary">HR</span>
              </span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#how-it-works" className="text-sm font-medium text-muted hover:text-primary transition-colors">How It Works</a>
              <a href="#categories" className="text-sm font-medium text-muted hover:text-primary transition-colors">Categories</a>
              <Link to="/login" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Login</Link>
              <Link to="/register" className="qhr-btn-primary py-2 px-5 text-sm">Get Started</Link>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-secondary">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 flex flex-col gap-4"
          >
            <a href="#how-it-works" className="text-lg font-medium text-secondary">How It Works</a>
            <a href="#categories" className="text-lg font-medium text-secondary">Categories</a>
            <Link to="/login" className="text-lg font-medium text-secondary">Login</Link>
            <Link to="/register" className="qhr-btn-primary text-center">Get Started</Link>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl mb-6 leading-[1.1]">
              Find Trusted Local Help — <span className="text-primary">Instantly</span>
            </h1>
            <p className="text-xl text-muted mb-10 max-w-xl">
              Connect with skilled workers near you for any job, big or small. Hire fast, work smart.
            </p>
            
            <div className="bg-white p-2 rounded-2xl shadow-hover flex flex-col md:flex-row gap-2 border border-gray-100 max-w-2xl">
              <div className="flex-1 flex items-center gap-2 px-4 py-3 border-b md:border-b-0 md:border-r border-gray-100">
                <MapPin className="text-primary" size={20} />
                <input 
                  type="text" 
                  placeholder="Your location" 
                  className="bg-transparent border-none outline-none w-full text-secondary font-medium"
                />
              </div>
              <div className="flex-1 flex items-center gap-2 px-4 py-3">
                <Search className="text-primary" size={20} />
                <input 
                  type="text" 
                  placeholder="What help do you need?" 
                  className="bg-transparent border-none outline-none w-full text-secondary font-medium"
                />
              </div>
              <button className="qhr-btn-primary whitespace-nowrap">
                Find Workers
              </button>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`} 
                    alt="User" 
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p className="text-sm text-muted font-medium">
                <span className="text-secondary font-bold">500+</span> workers available today
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse" />
            
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <WorkerCard name="Ravi Kumar" skill="Technician" rating={4.9} image="https://picsum.photos/seed/ravi/400/500" />
                <WorkerCard name="Anita Singh" skill="Housekeeping" rating={4.8} image="https://picsum.photos/seed/anita/400/500" />
              </div>
              <div className="space-y-4">
                <WorkerCard name="Suresh Das" skill="Agricultural" rating={4.7} image="https://picsum.photos/seed/suresh/400/500" />
                <WorkerCard name="Priya Devi" skill="Laborer" rating={4.9} image="https://picsum.photos/seed/priya/400/500" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">How It Works</h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Getting the help you need is simple and fast. Follow these three easy steps.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <Step 
              number="01" 
              title="Post a Job" 
              description="Tell us what you need help with and where you are located." 
              icon={<Search className="text-white" size={24} />}
            />
            <Step 
              number="02" 
              title="Browse Workers" 
              description="See available workers nearby, their ratings, and skills." 
              icon={<Star className="text-white" size={24} />}
            />
            <Step 
              number="03" 
              title="Hire Instantly" 
              description="Message and book your preferred worker in seconds." 
              icon={<ArrowRight className="text-white" size={24} />}
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl mb-2">Popular Categories</h2>
              <p className="text-muted">Find the right expert for your specific needs.</p>
            </div>
            <Link to="/search" className="text-primary font-bold flex items-center gap-2 hover:underline">
              View All <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            <CategoryCard title="Technician" icon="🔧" count={124} />
            <CategoryCard title="Agriculture" icon="🌾" count={86} />
            <CategoryCard title="Housekeeping" icon="🏠" count={210} />
            <CategoryCard title="Laborer" icon="👷" count={156} />
            <CategoryCard title="Driver" icon="🚗" count={94} />
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
              <Shield className="text-accent" size={32} />
            </div>
            <h3 className="text-xl mb-3">Verified Workers</h3>
            <p className="text-muted">Every worker on our platform goes through a strict verification process.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <MapPin className="text-primary" size={32} />
            </div>
            <h3 className="text-xl mb-3">GPS-Based Matching</h3>
            <p className="text-muted">Find the closest available help to your current location in real-time.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center mb-6">
              <Star className="text-yellow-500" size={32} />
            </div>
            <h3 className="text-xl mb-3">Rated & Reviewed</h3>
            <p className="text-muted">Read honest feedback from other seekers before you hire.</p>
          </div>
        </div>
      </section>

      {/* Worker CTA */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto bg-primary rounded-[32px] p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl mb-6">Are you a skilled worker?</h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Join QuickHR today and start connecting with people who need your skills. Set your own hours and earn more.
            </p>
            <Link to="/register?role=worker" className="bg-white text-primary px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors inline-block">
              Register as Worker
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <span className="text-3xl font-heading font-extrabold mb-6 block">
                <span className="text-primary">Quick</span>
                <span className="text-white">HR</span>
              </span>
              <p className="text-white/60 max-w-sm">
                The leading on-demand platform for local workforce. Connecting skills with needs, instantly.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Platform</h4>
              <ul className="space-y-4 text-white/60">
                <li><a href="#" className="hover:text-white">How It Works</a></li>
                <li><a href="#" className="hover:text-white">For Workers</a></li>
                <li><a href="#" className="hover:text-white">Categories</a></li>
                <li><a href="#" className="hover:text-white">Safety</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-white/60">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/10 text-center text-white/40 text-sm">
            © 2026 QuickHR. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function WorkerCard({ name, skill, rating, image }: { name: string, skill: string, rating: number, image: string }) {
  return (
    <div className="qhr-card p-4 flex flex-col gap-3 group hover:shadow-hover transition-all">
      <div className="relative overflow-hidden rounded-xl aspect-[4/5]">
        <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-secondary shadow-sm">
          <Star size={12} className="text-yellow-500 fill-yellow-500" />
          {rating}
        </div>
      </div>
      <div>
        <h4 className="text-secondary font-bold">{name}</h4>
        <p className="text-xs text-muted font-medium">{skill}</p>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
        <span className="text-[10px] font-bold text-accent uppercase tracking-wider">Available Now</span>
      </div>
    </div>
  );
}

function Step({ number, title, description, icon }: { number: string, title: string, description: string, icon: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center group">
      <div className="relative mb-8">
        <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center rotate-3 group-hover:rotate-6 transition-transform shadow-lg shadow-primary/20">
          {icon}
        </div>
        <div className="absolute -bottom-4 -right-4 w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white font-heading font-bold text-sm border-4 border-white">
          {number}
        </div>
      </div>
      <h3 className="text-2xl mb-3">{title}</h3>
      <p className="text-muted leading-relaxed">{description}</p>
    </div>
  );
}

function CategoryCard({ title, icon, count }: { title: string, icon: string, count: number }) {
  return (
    <div className="qhr-card p-6 flex flex-col items-center text-center hover:border-primary transition-colors cursor-pointer group">
      <span className="text-4xl mb-4 group-hover:scale-125 transition-transform">{icon}</span>
      <h4 className="text-secondary font-bold mb-1">{title}</h4>
      <p className="text-xs text-muted font-medium">{count} workers</p>
    </div>
  );
}
