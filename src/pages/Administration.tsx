import { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Heart,
  CheckCircle,
  Server,
  MessageSquareOff,
  Ban,
  Clock,
  FileText,
  Activity,
} from "lucide-react";
import { PageTransition } from "../components/ui/PageTransition";
import { StatCard } from "../components/ui/StatCard";
import { GlassCard } from "../components/ui/GlassCard";
import { auditLogs } from "../data/mockData";

function Toggle({ enabled, onChange, label }: { enabled: boolean; onChange: () => void; label: string }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-sm text-slate-300">{label}</span>
      <button
        onClick={onChange}
        className={`relative w-11 h-6 rounded-full transition-colors ${
          enabled ? "bg-violet-500" : "bg-white/10"
        }`}
      >
        <motion.div
          animate={{ x: enabled ? 20 : 2 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
        />
      </button>
    </div>
  );
}

export default function Administration() {
  const [policies, setPolicies] = useState({
    mandatoryPlatform: true,
    noMessageHours: true,
    workloadProtection: true,
    platformRestrictions: false,
    autoRecording: true,
    auditAlerts: true,
  });

  const [noMessageStart, setNoMessageStart] = useState("18:00");
  const [noMessageEnd, setNoMessageEnd] = useState("08:00");
  const [prepTimeBudget, setPrepTimeBudget] = useState(4);

  const toggle = (key: keyof typeof policies) => {
    setPolicies((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const severityColors = {
    info: "text-blue-400 bg-blue-500/20",
    warning: "text-amber-400 bg-amber-500/20",
    success: "text-emerald-400 bg-emerald-500/20",
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold tracking-widest text-violet-400 uppercase mb-1">
            Organization Policy
          </p>
          <h1 className="text-2xl font-bold text-white">Administration Dashboard</h1>
          <p className="text-slate-400 mt-1">
            System-level controls for platform compliance, team wellbeing, and infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard label="Platform Compliance" value={92} suffix="%" icon={Shield} delay={0} />
          <StatCard label="Team Wellbeing" value="Healthy" icon={Heart} delay={0.05} />
          <StatCard label="Policy Adherence" value={96} suffix="%" icon={CheckCircle} delay={0.1} />
          <StatCard label="System Health" value="99.9" suffix="%" icon={Server} delay={0.15} />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <GlassCard>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
              <MessageSquareOff className="w-4 h-4 text-violet-400" />
              Communication Policies
            </h3>
            <div className="divide-y divide-white/5">
              <Toggle
                label="Mandatory primary platform policy"
                enabled={policies.mandatoryPlatform}
                onChange={() => toggle("mandatoryPlatform")}
              />
              <Toggle
                label="No-message hours"
                enabled={policies.noMessageHours}
                onChange={() => toggle("noMessageHours")}
              />
              <Toggle
                label="Auto-recording uploads"
                enabled={policies.autoRecording}
                onChange={() => toggle("autoRecording")}
              />
            </div>

            {policies.noMessageHours && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-4 p-4 rounded-lg bg-white/3 border border-white/5"
              >
                <p className="text-xs font-medium text-slate-400 mb-3 uppercase tracking-wider">
                  No-Message Hours
                </p>
                <div className="flex items-center gap-3">
                  <div>
                    <label className="text-xs text-slate-500">From</label>
                    <input
                      type="time"
                      value={noMessageStart}
                      onChange={(e) => setNoMessageStart(e.target.value)}
                      className="block mt-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white"
                    />
                  </div>
                  <span className="text-slate-500 mt-5">to</span>
                  <div>
                    <label className="text-xs text-slate-500">Until</label>
                    <input
                      type="time"
                      value={noMessageEnd}
                      onChange={(e) => setNoMessageEnd(e.target.value)}
                      className="block mt-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
              <Ban className="w-4 h-4 text-violet-400" />
              Platform Restrictions
            </h3>
            <div className="divide-y divide-white/5">
              <Toggle
                label="Block unauthorized communication apps"
                enabled={policies.platformRestrictions}
                onChange={() => toggle("platformRestrictions")}
              />
              <Toggle
                label="Audit log alerts"
                enabled={policies.auditAlerts}
                onChange={() => toggle("auditAlerts")}
              />
            </div>
            <div className="mt-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <p className="text-xs text-amber-300">
                3 unauthorized apps detected this week: WhatsApp Groups, Telegram, unofficial LMS plugins
              </p>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4 text-violet-400" />
              Workload Protection
            </h3>
            <Toggle
              label="Enforce prep time budgets"
              enabled={policies.workloadProtection}
              onChange={() => toggle("workloadProtection")}
            />
            {policies.workloadProtection && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">Weekly prep time budget</span>
                  <span className="text-sm font-medium text-white">{prepTimeBudget} hours</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={8}
                  value={prepTimeBudget}
                  onChange={(e) => setPrepTimeBudget(Number(e.target.value))}
                  className="w-full accent-violet-500"
                />
                <p className="text-xs text-slate-500 mt-2">
                  EduBridge tracks lesson creation time and alerts when budget is exceeded
                </p>
              </motion.div>
            )}
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
              <Activity className="w-4 h-4 text-violet-400" />
              Infrastructure Monitoring
            </h3>
            <div className="space-y-3">
              {[
                { label: "Video Streaming", status: "Operational", uptime: "99.9%" },
                { label: "Recording Storage", status: "Operational", uptime: "99.8%" },
                { label: "Hybrid Sync Engine", status: "Operational", uptime: "99.7%" },
                { label: "AI Lesson Generator", status: "Operational", uptime: "99.5%" },
              ].map((service) => (
                <div key={service.label} className="flex items-center justify-between p-3 rounded-lg bg-white/3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 live-pulse" />
                    <span className="text-sm text-white">{service.label}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-emerald-400">{service.status}</p>
                    <p className="text-[10px] text-slate-500">{service.uptime}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <GlassCard>
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <FileText className="w-4 h-4 text-violet-400" />
            Audit Logs
          </h3>
          <div className="space-y-2">
            {auditLogs.map((log, i) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center justify-between p-3 rounded-lg bg-white/3"
              >
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium uppercase ${severityColors[log.severity as keyof typeof severityColors]}`}>
                    {log.severity}
                  </span>
                  <span className="text-sm text-white">{log.action}</span>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">{log.user}</p>
                  <p className="text-[10px] text-slate-500">{log.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
