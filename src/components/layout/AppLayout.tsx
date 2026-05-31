import { useState } from "react";
import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { Bell, Search } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { FloatingOrbs } from "../ui/FloatingOrbs";
import { currentUser } from "../../data/mockData";

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <div className="min-h-screen bg-[#070B14] relative">
      <FloatingOrbs />
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />

      <motion.main
        animate={{ marginLeft: collapsed ? 72 : 256 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="relative z-10 min-h-screen"
      >
        <header className="sticky top-0 z-30 border-b border-white/5 bg-[#070B14]/80 backdrop-blur-xl">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search sessions, content, participants..."
                className="w-80 pl-10 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500/50 transition-colors"
              />
            </div>

            <div className="flex items-center gap-4 ml-auto">
              <button className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-violet-500" />
              </button>
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-white">{currentUser.name}</p>
                  <p className="text-xs text-slate-500">{currentUser.department}</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-sm font-bold text-white">
                  {currentUser.avatar}
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6">
          <Outlet context={{ greeting }} />
        </div>
      </motion.main>
    </div>
  );
}
