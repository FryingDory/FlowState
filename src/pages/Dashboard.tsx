import { useNavigate, useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Calendar,
  Users,
  Video,
  TrendingUp,
  Plus,
  Play,
  Upload,
  ClipboardCheck,
  FileText,
  MessageCircle,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import { PageTransition } from "../components/ui/PageTransition";
import { StatCard } from "../components/ui/StatCard";
import { GlassCard } from "../components/ui/GlassCard";
import { ModeBadge } from "../components/ui/Badge";
import { GradientButton } from "../components/ui/GradientButton";
import { UserFlowSection } from "../components/workflow/UserFlowSection";
import {
  currentUser,
  dashboardStats,
  upcomingSessions,
  notifications,
} from "../data/mockData";

const notificationIcons = {
  assignment: FileText,
  question: MessageCircle,
  warning: AlertTriangle,
  success: CheckCircle,
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { greeting } = useOutletContext<{ greeting: string }>();

  const quickActions = [
    { label: "Create Session", icon: Plus, action: () => navigate("/lessons") },
    { label: "Start Hybrid Session", icon: Play, action: () => navigate("/classroom") },
    { label: "Upload Recording", icon: Upload, action: () => {} },
    { label: "Take Attendance", icon: ClipboardCheck, action: () => navigate("/classroom") },
  ];

  return (
    <PageTransition>
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-2"
        >
          <h1 className="text-2xl font-bold text-white">
            {greeting}, <span className="gradient-text">{currentUser.name}</span>
          </h1>
          <p className="text-slate-400 mt-1">
            You have {dashboardStats.todaysSessions} sessions today across all delivery modes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard label="Today's Sessions" value={dashboardStats.todaysSessions} icon={Calendar} delay={0} />
          <StatCard label="Participants Reached" value={dashboardStats.participantsReached} icon={Users} delay={0.05} />
          <StatCard label="Hybrid Sessions" value={dashboardStats.hybridSessions} icon={Video} delay={0.1} />
          <StatCard
            label="Attendance Rate"
            value={dashboardStats.attendanceRate}
            suffix="%"
            icon={TrendingUp}
            trend="+2.3% from last week"
            delay={0.15}
          />
        </div>

        <UserFlowSection />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold text-white">Upcoming Sessions</h2>
            <div className="space-y-3">
              {upcomingSessions.map((cls, i) => (
                <GlassCard key={cls.id} hover className="cursor-pointer" onClick={() => navigate("/classroom")}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 flex items-center justify-center border border-violet-500/20">
                        <Video className="w-5 h-5 text-violet-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{cls.title}</p>
                        <p className="text-sm text-slate-400">
                          {cls.room} · {cls.participants} participants
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <ModeBadge mode={cls.mode} />
                      <span className="text-sm font-medium text-slate-300">{cls.time}</span>
                    </div>
                  </motion.div>
                </GlassCard>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Notifications</h2>
            <GlassCard className="space-y-3">
              {notifications.map((notif, i) => {
                const Icon = notificationIcons[notif.type as keyof typeof notificationIcons];
                return (
                  <motion.div
                    key={notif.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className={`flex items-start gap-3 p-3 rounded-lg ${notif.unread ? "bg-white/5" : ""}`}
                  >
                    <div className={`p-1.5 rounded-lg ${
                      notif.type === "warning" ? "bg-amber-500/20" :
                      notif.type === "success" ? "bg-emerald-500/20" : "bg-violet-500/20"
                    }`}>
                      <Icon className={`w-4 h-4 ${
                        notif.type === "warning" ? "text-amber-400" :
                        notif.type === "success" ? "text-emerald-400" : "text-violet-400"
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white">{notif.message}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{notif.time}</p>
                    </div>
                    {notif.unread && (
                      <span className="w-2 h-2 rounded-full bg-violet-500 shrink-0 mt-1.5" />
                    )}
                  </motion.div>
                );
              })}
            </GlassCard>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, i) => (
              <motion.button
                key={action.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                whileHover={{ y: -2, borderColor: "rgba(139, 92, 246, 0.3)" }}
                onClick={action.action}
                className="glass rounded-xl p-5 text-left hover:bg-white/5 transition-colors border border-transparent"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/20 to-blue-500/20 flex items-center justify-center mb-3">
                  <action.icon className="w-5 h-5 text-violet-400" />
                </div>
                <p className="text-sm font-medium text-white">{action.label}</p>
              </motion.button>
            ))}
          </div>
        </div>

        <GlassCard className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-violet-400 uppercase tracking-wider mb-1">Ready to start?</p>
            <p className="text-white font-medium">Launch your next hybrid session with AI-adapted content</p>
          </div>
          <GradientButton onClick={() => navigate("/classroom")} size="lg">
            Open Hybrid Session →
          </GradientButton>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
