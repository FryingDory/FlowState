import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  FileText,
  TrendingUp,
  BookOpen,
  Clock,
  Bell,
  Video,
  Monitor,
  Building2,
  Layers,
  CheckCircle,
} from "lucide-react";
import { PageTransition } from "../components/ui/PageTransition";
import { StatCard } from "../components/ui/StatCard";
import { GlassCard } from "../components/ui/GlassCard";
import { ModeBadge } from "../components/ui/Badge";
import {
  learnerProfile,
  learnerSchedule,
  learnerAssignments,
  announcements,
  recordedSessions,
} from "../data/mockData";

type Mode = "Online" | "Offline" | "Hybrid";

const modeIcons = { Online: Monitor, Offline: Building2, Hybrid: Layers };

export default function Students() {
  const [activeMode, setActiveMode] = useState<Mode>("Hybrid");

  const participationHistory = [
    { week: "Week 1", score: 82 },
    { week: "Week 2", score: 85 },
    { week: "Week 3", score: 88 },
    { week: "Week 4", score: 87 },
    { week: "Week 5", score: 91 },
  ];

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase mb-1">
              My Progress
            </p>
            <h1 className="text-2xl font-bold text-white">
              Welcome, <span className="gradient-text">{learnerProfile.name}</span>
            </h1>
            <p className="text-slate-400 mt-1">
              {learnerProfile.program} · {learnerProfile.track}
            </p>
          </div>

          <div className="glass rounded-xl p-1 flex gap-1">
            {(["Online", "Offline", "Hybrid"] as Mode[]).map((mode) => {
              const Icon = modeIcons[mode];
              return (
                <button
                  key={mode}
                  onClick={() => setActiveMode(mode)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeMode === mode
                      ? "bg-gradient-to-r from-violet-500/20 to-blue-500/20 text-white border border-violet-500/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {mode}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={activeMode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-lg bg-violet-500/10 border border-violet-500/20 text-sm text-violet-200"
        >
          Viewing in <strong>{activeMode}</strong> mode — progress synced across all delivery modes (87% participation)
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard label="Attendance" value={92} suffix="%" icon={Calendar} delay={0} />
          <StatCard label="Assignments" value={8} suffix=" Pending" icon={FileText} delay={0.05} />
          <StatCard label="Participation" value={87} suffix="%" icon={TrendingUp} delay={0.1} />
          <StatCard label="Sessions This Week" value={14} icon={BookOpen} delay={0.15} />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-violet-400" />
              Today's Schedule
            </h2>
            <div className="space-y-3">
              {learnerSchedule.map((item, i) => (
                <GlassCard key={item.id} hover>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <p className="font-medium text-white">{item.title}</p>
                      <p className="text-sm text-slate-400">{item.room}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <ModeBadge mode={item.mode} />
                      <span className="text-sm text-slate-300">{item.time}</span>
                    </div>
                  </motion.div>
                </GlassCard>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-violet-400" />
              Assignments
            </h2>
            <GlassCard className="space-y-3">
              {learnerAssignments.map((a, i) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-white/3"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{a.title}</p>
                    <p className="text-xs text-slate-500">{a.course} · Due {a.due}</p>
                  </div>
                  {a.status === "pending" ? (
                    <span className="text-xs px-2 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                      Pending
                    </span>
                  ) : (
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                  )}
                </motion.div>
              ))}
            </GlassCard>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <GlassCard>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
              <Bell className="w-4 h-4 text-violet-400" />
              Announcements
            </h3>
            <div className="space-y-3">
              {announcements.map((a) => (
                <div key={a.id} className="p-3 rounded-lg bg-white/3">
                  <p className="text-sm text-white">{a.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{a.course} · {a.date}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
              <Video className="w-4 h-4 text-violet-400" />
              Recorded Sessions
            </h3>
            <div className="space-y-3">
              {recordedSessions.map((r) => (
                <div key={r.id} className="flex items-center gap-3 p-3 rounded-lg bg-white/3 hover:bg-white/5 cursor-pointer transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center">
                    <Video className="w-4 h-4 text-violet-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white truncate">{r.title}</p>
                    <p className="text-xs text-slate-500">{r.duration} · {r.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-violet-400" />
              Participation History
            </h3>
            <div className="space-y-2">
              {participationHistory.map((w) => (
                <div key={w.week}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">{w.week}</span>
                    <span className="text-white">{w.score}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${w.score}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  );
}
