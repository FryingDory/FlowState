import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  BarChart2,
  MonitorUp,
  PenTool,
  ClipboardCheck,
  Zap,
  Send,
  Circle,
  Users,
  Building2,
  Wifi,
} from "lucide-react";
import { PageTransition } from "../components/ui/PageTransition";
import { GlassCard } from "../components/ui/GlassCard";
import { Badge } from "../components/ui/Badge";
import { chatMessages, engagementHeatmap } from "../data/mockData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const sessionControls = [
  { label: "Start Recording", icon: Mic, active: true },
  { label: "Launch Poll", icon: BarChart2, active: false },
  { label: "Share Screen", icon: MonitorUp, active: false },
  { label: "Whiteboard", icon: PenTool, active: false },
  { label: "Attendance", icon: ClipboardCheck, active: false },
  { label: "Raise Engagement", icon: Zap, active: false },
];

const pollOptions = [
  { label: "Linear Regression", votes: 3, color: "#8b5cf6" },
  { label: "K-Means Clustering", votes: 8, color: "#3b82f6" },
  { label: "Decision Tree", votes: 18, color: "#10b981" },
  { label: "PCA", votes: 6, color: "#f59e0b" },
];

const whiteboardStrokes = [
  { x: 20, y: 30, w: 120, h: 2 },
  { x: 20, y: 50, w: 80, h: 2 },
  { x: 160, y: 25, w: 60, h: 60, rounded: true },
  { x: 40, y: 80, w: 100, h: 40, rounded: true },
  { x: 200, y: 70, w: 2, h: 50 },
];

const remoteParticipants = [
  "PP", "MG", "SA", "DK", "ET", "LW", "MB", "AR", "CT", "FH", "NG", "TA", "ZM", "KL", "IR",
];
const inPersonParticipants = [
  "AC", "JW", "RS", "BW", "NK", "TW", "ZA", "EP", "VL", "CD", "MA", "GL", "EW", "SI", "LM", "YT", "AO", "BC", "LS", "HN",
];

export default function HybridClassroom() {
  const [activeControl, setActiveControl] = useState("Start Recording");
  const [showPoll, setShowPoll] = useState(true);
  const [messages, setMessages] = useState(chatMessages);
  const [newMessage, setNewMessage] = useState("");
  const [pollData, setPollData] = useState(pollOptions);
  const [recording, setRecording] = useState(true);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPollData((prev) =>
        prev.map((opt) =>
          opt.label === "Decision Tree"
            ? { ...opt, votes: Math.min(opt.votes + 1, 22) }
            : opt
        )
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const totalVotes = pollData.reduce((sum, o) => sum + o.votes, 0);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    setMessages([
      ...messages,
      {
        id: messages.length + 1,
        user: "Dr. Sarah Johnson",
        mode: "Hybrid" as const,
        message: newMessage,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setNewMessage("");
  };

  const handleControl = (label: string) => {
    setActiveControl(label);
    if (label === "Launch Poll") setShowPoll(true);
    if (label === "Start Recording") setRecording(!recording);
  };

  return (
    <PageTransition>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Badge variant="live">LIVE</Badge>
              {recording && (
                <span className="flex items-center gap-1.5 text-xs text-red-400">
                  <Circle className="w-2 h-2 fill-red-400 live-pulse" />
                  Recording · {formatTime(elapsed)}
                </span>
              )}
              <span className="text-xs text-emerald-400">35 Participants Active</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Live Hybrid Session</h1>
            <p className="text-slate-400 text-sm">AI Fundamentals · Lab 204 + Virtual</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[calc(100vh-220px)]">
          {/* Left Panel - Session Controls */}
          <div className="lg:col-span-2 space-y-3">
            <GlassCard className="p-3 space-y-1.5">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">
                Session Controls
              </p>
              {sessionControls.map((ctrl) => (
                <motion.button
                  key={ctrl.label}
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleControl(ctrl.label)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-all ${
                    activeControl === ctrl.label
                      ? "bg-gradient-to-r from-violet-500/20 to-blue-500/20 text-white border border-violet-500/30"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <ctrl.icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{ctrl.label}</span>
                </motion.button>
              ))}
            </GlassCard>

            <GlassCard className="p-3">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Participation Heatmap
              </p>
              <ResponsiveContainer width="100%" height={120}>
                <BarChart data={engagementHeatmap} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" tick={{ fill: "#94a3b8", fontSize: 11 }} width={50} />
                  <Tooltip />
                  <Bar dataKey="engaged" stackId="a" fill="#8b5cf6" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="passive" stackId="a" fill="#374151" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>
          </div>

          {/* Center Panel */}
          <div className="lg:col-span-7 space-y-4">
            <GlassCard className="p-0 overflow-hidden">
              <div className="p-4 border-b border-white/5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-violet-400 font-medium uppercase tracking-wider">Current Topic</p>
                  <h2 className="text-lg font-semibold text-white">Introduction to Machine Learning</h2>
                </div>
                <span className="text-sm text-slate-400">Slide 4 of 12</span>
              </div>

              <div className="p-6 min-h-[200px] bg-gradient-to-br from-violet-950/30 to-blue-950/20">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h3 className="text-white font-medium">Supervised Learning</h3>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-violet-400" />
                        Labeled training data
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-400" />
                        Classification & Regression
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        Decision Trees, SVM, Neural Nets
                      </li>
                    </ul>
                  </div>
                  <div className="glass rounded-lg p-4 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-4xl font-bold gradient-text">ML</p>
                      <p className="text-xs text-slate-400 mt-1">Machine Learning Pipeline</p>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Shared Whiteboard */}
            <GlassCard>
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-white flex items-center gap-2">
                  <PenTool className="w-4 h-4 text-violet-400" />
                  Shared Whiteboard
                </p>
                <span className="text-xs text-slate-500">3 contributors active</span>
              </div>
              <div className="relative h-36 rounded-lg bg-[#0a0f1a] border border-white/5 overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 280 120">
                  {whiteboardStrokes.map((s, i) =>
                    s.rounded ? (
                      <motion.rect
                        key={i}
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ delay: i * 0.3 }}
                        x={s.x}
                        y={s.y}
                        width={s.w}
                        height={s.h}
                        rx={4}
                        fill="none"
                        stroke="#8b5cf6"
                        strokeWidth={2}
                      />
                    ) : (
                      <motion.line
                        key={i}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: i * 0.3 }}
                        x1={s.x}
                        y1={s.y}
                        x2={s.x + s.w}
                        y2={s.y + s.h}
                        stroke="#60a5fa"
                        strokeWidth={2}
                      />
                    )
                  )}
                  <text x="170" y="55" fill="#10b981" fontSize="10" fontFamily="Inter">
                    Decision Tree
                  </text>
                  <text x="45" y="105" fill="#f59e0b" fontSize="9" fontFamily="Inter">
                    Priya (Online)
                  </text>
                </svg>
                <div className="absolute bottom-2 right-2 flex gap-1">
                  {["#8b5cf6", "#3b82f6", "#10b981", "#f59e0b"].map((c) => (
                    <div key={c} className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: c }} />
                  ))}
                </div>
              </div>
            </GlassCard>

            {/* Live Poll */}
            <AnimatePresence>
              {showPoll && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <GlassCard>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-xs text-violet-400 font-medium uppercase tracking-wider">Live Poll</p>
                        <h3 className="text-white font-semibold">Which algorithm is supervised?</h3>
                      </div>
                      <button
                        onClick={() => setShowPoll(false)}
                        className="text-xs text-slate-500 hover:text-white"
                      >
                        Dismiss
                      </button>
                    </div>
                    <div className="space-y-2">
                      {pollData.map((opt) => (
                        <div key={opt.label} className="relative">
                          <div className="flex items-center justify-between text-sm mb-1 relative z-10">
                            <span className="text-white">{opt.label}</span>
                            <span className="text-slate-400">
                              {opt.votes} ({Math.round((opt.votes / totalVotes) * 100)}%)
                            </span>
                          </div>
                          <div className="h-8 rounded-lg bg-white/5 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${(opt.votes / totalVotes) * 100}%` }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className="h-full rounded-lg"
                              style={{ backgroundColor: opt.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-slate-500 mt-3">{totalVotes} responses · In-person & remote participants</p>
                  </GlassCard>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Unified Chat */}
            <GlassCard>
              <p className="text-sm font-semibold text-white mb-3">Unified Q&A</p>
              <div className="space-y-2 max-h-40 overflow-y-auto mb-3">
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-start gap-2 p-2 rounded-lg bg-white/3"
                  >
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500/30 to-blue-500/30 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                      {msg.user.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-white">{msg.user}</span>
                        <Badge variant={msg.mode === "Online" ? "online" : msg.mode === "Offline" ? "offline" : "hybrid"}>
                          {msg.mode}
                        </Badge>
                        <span className="text-[10px] text-slate-500">{msg.time}</span>
                      </div>
                      <p className="text-sm text-slate-300 mt-0.5">{msg.message}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Reply to unified Q&A..."
                  className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500/50"
                />
                <button
                  onClick={handleSendMessage}
                  className="p-2 rounded-lg gradient-btn text-white"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </GlassCard>
          </div>

          {/* Right Panel - Participants */}
          <div className="lg:col-span-3 space-y-3">
            <GlassCard className="p-3">
              <div className="flex items-center gap-2 mb-3">
                <Building2 className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-semibold text-white">In-Person</span>
                <span className="ml-auto text-xs text-emerald-400">{inPersonParticipants.length} Present</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {inPersonParticipants.map((avatar, i) => (
                  <motion.div
                    key={avatar + i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.02 }}
                    className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-[10px] font-bold text-emerald-300"
                    title={`Participant ${avatar}`}
                  >
                    {avatar}
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-3">
              <div className="flex items-center gap-2 mb-3">
                <Wifi className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-semibold text-white">Remote</span>
                <span className="ml-auto text-xs text-blue-400">{remoteParticipants.length} Present</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {remoteParticipants.map((avatar, i) => (
                  <motion.div
                    key={avatar + i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.02 }}
                    className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-[10px] font-bold text-blue-300"
                  >
                    {avatar}
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-3">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-violet-400" />
                <span className="text-sm font-semibold text-white">Session Stats</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Present</span>
                  <span className="text-white font-medium">35/52</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Engagement</span>
                  <span className="text-emerald-400 font-medium">87%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Questions</span>
                  <span className="text-white font-medium">12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Poll Responses</span>
                  <span className="text-white font-medium">{totalVotes}</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
