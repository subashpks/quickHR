import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Search, 
  Calendar, 
  MessageSquare, 
  User, 
  Bell, 
  LogOut,
  Menu,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: "worker" | "seeker";
}

export default function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    ...(role === "seeker" ? [{ name: "Find Workers", icon: Search, path: "/search" }] : []),
    { name: "Bookings", icon: Calendar, path: "/bookings" },
    { name: "Messages", icon: MessageSquare, path: "/messages" },
    { name: "Profile", icon: User, path: "/profile" },
  ];

  const handleLogout = () => {
    // Firebase logout logic
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-secondary text-white p-6 fixed h-full">
        <div className="mb-10">
          <Link to="/" className="text-2xl font-heading font-extrabold">
            <span className="text-primary">Quick</span>
            <span className="text-white">HR</span>
          </Link>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium",
                location.pathname === item.path 
                  ? "bg-primary text-white" 
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon size={20} />
              {item.name}
            </Link>
          ))}
        </nav>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-colors font-medium mt-auto"
        >
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 min-h-screen flex flex-col">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 text-secondary"
          >
            <Menu size={24} />
          </button>

          <div className="lg:hidden flex items-center gap-2">
            <span className="text-xl font-heading font-extrabold">
              <span className="text-primary">Q</span>
              <span className="text-secondary">HR</span>
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <button className="p-2 text-muted hover:text-secondary relative">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full border-2 border-white" />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-secondary">John Doe</p>
                <p className="text-[10px] font-bold text-muted uppercase tracking-wider">{role}</p>
              </div>
              <img 
                src="https://picsum.photos/seed/user1/100/100" 
                alt="Profile" 
                className="w-10 h-10 rounded-full object-cover border-2 border-gray-50"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 lg:p-8 flex-1">
          {children}
        </div>

        {/* Mobile Bottom Nav */}
        <nav className="lg:hidden fixed bottom-0 w-full bg-white border-t border-gray-100 flex justify-around items-center h-16 px-2 z-40">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-1 transition-colors",
                location.pathname === item.path ? "text-primary" : "text-muted"
              )}
            >
              <item.icon size={20} />
              <span className="text-[10px] font-bold uppercase tracking-tighter">{item.name}</span>
            </Link>
          ))}
        </nav>
      </main>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-secondary/60 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-72 bg-secondary text-white p-6 z-[60] lg:hidden flex flex-col"
            >
              <div className="flex justify-between items-center mb-10">
                <span className="text-2xl font-heading font-extrabold">
                  <span className="text-primary">Quick</span>
                  <span className="text-white">HR</span>
                </span>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-white/60">
                  <X size={24} />
                </button>
              </div>

              <nav className="flex-1 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium",
                      location.pathname === item.path 
                        ? "bg-primary text-white" 
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <item.icon size={20} />
                    {item.name}
                  </Link>
                ))}
              </nav>

              <button 
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-colors font-medium mt-auto"
              >
                <LogOut size={20} />
                Logout
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
