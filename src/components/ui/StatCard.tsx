import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  suffix?: string;
  trend?: string;
  delay?: number;
}

export function StatCard({ label, value, icon: Icon, suffix = "", trend, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass rounded-xl p-5 shadow-lg shadow-black/20"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400 mb-1">{label}</p>
          <p className="text-3xl font-bold text-white">
            {value}
            {suffix && <span className="text-lg text-slate-400 ml-1">{suffix}</span>}
          </p>
          {trend && <p className="text-xs text-emerald-400 mt-1">{trend}</p>}
        </div>
        <div className="p-2.5 rounded-lg bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/20">
          <Icon className="w-5 h-5 text-violet-400" />
        </div>
      </div>
    </motion.div>
  );
}
