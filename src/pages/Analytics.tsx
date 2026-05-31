import { motion } from "framer-motion";
import {
  Clock,
  Repeat,
  Zap,
  TrendingUp,
  Building,
  MessageSquareOff,
  Layers,
} from "lucide-react";
import { PageTransition } from "../components/ui/PageTransition";
import { StatCard } from "../components/ui/StatCard";
import { GlassCard } from "../components/ui/GlassCard";
import {
  attendanceTrend,
  participationTrend,
  completionData,
  institutionMetrics,
} from "../data/mockData";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function Analytics() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold tracking-widest text-violet-400 uppercase mb-1">
            Insights
          </p>
          <h1 className="text-2xl font-bold text-white">Analytics Dashboard</h1>
          <p className="text-slate-400 mt-1">
            Cross-mode performance across sessions, teams, and your organization.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
            Efficiency Metrics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard label="Time Saved" value={78} suffix=" Hours" icon={Clock} trend="+12 hrs this month" delay={0} />
            <StatCard label="Content Reuse Rate" value={85} suffix="%" icon={Repeat} trend="↑ 8% from last term" delay={0.05} />
            <StatCard label="Engagement Score" value={91} suffix="%" icon={Zap} trend="Across all modes" delay={0.1} />
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <GlassCard>
            <h3 className="text-sm font-semibold text-white mb-1 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-violet-400" />
              Attendance Trend
            </h3>
            <p className="text-xs text-slate-500 mb-4">By delivery mode over 7 weeks</p>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={attendanceTrend}>
                <defs>
                  <linearGradient id="onlineGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="offlineGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="hybridGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="week" tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis domain={[80, 100]} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="online" stroke="#3b82f6" fill="url(#onlineGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="offline" stroke="#10b981" fill="url(#offlineGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="hybrid" stroke="#8b5cf6" fill="url(#hybridGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-semibold text-white mb-1 flex items-center gap-2">
              <Zap className="w-4 h-4 text-violet-400" />
              Participation Trend
            </h3>
            <p className="text-xs text-slate-500 mb-4">Daily engagement scores this week</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={participationTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis domain={[60, 100]} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                  {participationTrend.map((_, i) => (
                    <Cell key={i} fill={`hsl(${260 + i * 8}, 70%, 60%)`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <GlassCard>
            <h3 className="text-sm font-semibold text-white mb-4">Completion Rate</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={completionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {completionData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2">
              {completionData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5 text-xs text-slate-400">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                  {d.name} ({d.value}%)
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="xl:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-1 flex items-center gap-2">
              <Building className="w-4 h-4 text-violet-400" />
              Organization Metrics
            </h3>
            <p className="text-xs text-slate-500 mb-4">Platform consolidation & hybrid effectiveness</p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={institutionMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis domain={[40, 100]} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="consolidation" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4 }} name="Platform Consolidation" />
                <Line type="monotone" dataKey="communication" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} name="Communication Reduction" />
                <Line type="monotone" dataKey="hybrid" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} name="Hybrid Effectiveness" />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Platform Consolidation", value: "72%", icon: Building, color: "text-violet-400" },
            { label: "Communication Reduction", value: "64%", icon: MessageSquareOff, color: "text-blue-400" },
            { label: "Hybrid Effectiveness", value: "89%", icon: Layers, color: "text-emerald-400" },
          ].map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <GlassCard className="text-center">
                <metric.icon className={`w-8 h-8 mx-auto mb-3 ${metric.color}`} />
                <p className="text-3xl font-bold text-white">{metric.value}</p>
                <p className="text-sm text-slate-400 mt-1">{metric.label}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
