import { useState, type ComponentType, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Building2,
  Monitor,
  Layers,
  CheckCircle2,
  Loader2,
  BookOpen,
  Target,
  FileText,
  Activity,
  ClipboardList,
} from "lucide-react";
import { PageTransition } from "../components/ui/PageTransition";
import { GlassCard } from "../components/ui/GlassCard";
import { GradientButton } from "../components/ui/GradientButton";
import { defaultLessonForm, generatedLessonOutputs } from "../data/mockData";

type GenerationState = "idle" | "generating" | "complete";

export default function Lessons() {
  const [form, setForm] = useState(defaultLessonForm);
  const [generationState, setGenerationState] = useState<GenerationState>("idle");
  const [activeTab, setActiveTab] = useState<"offline" | "online" | "hybrid">("offline");

  const handleGenerate = () => {
    setGenerationState("generating");
    setTimeout(() => setGenerationState("complete"), 2800);
  };

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const modeConfig = {
    offline: { icon: Building2, data: generatedLessonOutputs.offline },
    online: { icon: Monitor, data: generatedLessonOutputs.online },
    hybrid: { icon: Layers, data: generatedLessonOutputs.hybrid },
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="w-5 h-5 text-violet-400" />
            <span className="text-xs font-semibold tracking-widest text-violet-400 uppercase">
              Adaptive Pedagogy
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white">Session Builder</h1>
          <p className="text-slate-400 mt-1">
            Design once. EduBridge adapts your content for in-person, remote, and hybrid delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <GlassCard className="space-y-5">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-violet-400" />
              Single Session Plan
            </h2>

            <div className="space-y-4">
              <Field label="Lesson Title" icon={BookOpen}>
                <input
                  value={form.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  className="input-field"
                />
              </Field>

              <Field label="Learning Objectives" icon={Target}>
                <textarea
                  value={form.objectives}
                  onChange={(e) => updateField("objectives", e.target.value)}
                  rows={3}
                  className="input-field resize-none"
                />
              </Field>

              <Field label="Topic" icon={FileText}>
                <input
                  value={form.topic}
                  onChange={(e) => updateField("topic", e.target.value)}
                  className="input-field"
                />
              </Field>

              <Field label="Resources" icon={FileText}>
                <textarea
                  value={form.resources}
                  onChange={(e) => updateField("resources", e.target.value)}
                  rows={2}
                  className="input-field resize-none"
                />
              </Field>

              <Field label="Activities" icon={Activity}>
                <textarea
                  value={form.activities}
                  onChange={(e) => updateField("activities", e.target.value)}
                  rows={2}
                  className="input-field resize-none"
                />
              </Field>

              <Field label="Assessment" icon={ClipboardList}>
                <textarea
                  value={form.assessment}
                  onChange={(e) => updateField("assessment", e.target.value)}
                  rows={2}
                  className="input-field resize-none"
                />
              </Field>
            </div>

            <GradientButton
              onClick={handleGenerate}
              disabled={generationState === "generating"}
              size="lg"
              className="w-full justify-center"
            >
              {generationState === "generating" ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating Adaptive Content...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Adaptive Content
                </>
              )}
            </GradientButton>
          </GlassCard>

          <div className="space-y-4">
            <AnimatePresence mode="wait">
              {generationState === "idle" && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <GlassCard className="h-full flex flex-col items-center justify-center text-center py-16">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 flex items-center justify-center mb-6 border border-violet-500/20">
                      <Sparkles className="w-10 h-10 text-violet-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">AI-Powered Adaptation</h3>
                    <p className="text-slate-400 max-w-sm">
                      Enter your lesson details and click generate. EduBridge will create three
                      mode-specific versions from a single plan.
                    </p>
                    <div className="flex gap-3 mt-8">
                      {(["Offline", "Online", "Hybrid"] as const).map((mode) => (
                        <span
                          key={mode}
                          className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 text-slate-400 border border-white/10"
                        >
                          {mode}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              )}

              {generationState === "generating" && (
                <motion.div
                  key="generating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <GlassCard className="h-full flex flex-col items-center justify-center py-16">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-16 h-16 rounded-full border-2 border-violet-500/30 border-t-violet-500 mb-6"
                    />
                    <h3 className="text-lg font-semibold text-white mb-2">Adapting Your Lesson</h3>
                    <div className="space-y-2 w-full max-w-xs">
                      {["Analyzing learning objectives...", "Generating offline activities...", "Creating online interactions...", "Building hybrid engagement plan..."].map(
                        (step, i) => (
                          <motion.div
                            key={step}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.6 }}
                            className="flex items-center gap-2 text-sm text-slate-400"
                          >
                            <Loader2 className="w-3 h-3 animate-spin text-violet-400" />
                            {step}
                          </motion.div>
                        )
                      )}
                    </div>
                  </GlassCard>
                </motion.div>
              )}

              {generationState === "complete" && (
                <motion.div
                  key="complete"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4"
                >
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span className="text-sm text-emerald-300">
                      Generated from a single lesson plan — 3 delivery modes ready
                    </span>
                  </motion.div>

                  <div className="flex gap-2">
                    {(["offline", "online", "hybrid"] as const).map((mode) => {
                      const { icon: Icon, data } = modeConfig[mode];
                      return (
                        <button
                          key={mode}
                          onClick={() => setActiveTab(mode)}
                          className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                            activeTab === mode
                              ? "bg-gradient-to-r from-violet-500/20 to-blue-500/20 text-white border border-violet-500/30"
                              : "text-slate-400 hover:text-white bg-white/5 border border-transparent"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          {data.title.replace(" Mode", "")}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    {(["offline", "online", "hybrid"] as const).map((mode) =>
                      activeTab === mode ? (
                        <motion.div
                          key={mode}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                        >
                          <GlassCard className="space-y-4">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center"
                                style={{ backgroundColor: `${modeConfig[mode].data.color}20` }}
                              >
                                {(() => {
                                  const Icon = modeConfig[mode].icon;
                                  return <Icon className="w-5 h-5" style={{ color: modeConfig[mode].data.color }} />;
                                })()}
                              </div>
                              <div>
                                <h3 className="font-semibold text-white">{modeConfig[mode].data.title}</h3>
                                <p className="text-xs text-slate-500">Section {mode === "offline" ? "A" : mode === "online" ? "B" : "C"}</p>
                              </div>
                            </div>

                            <div className="space-y-3">
                              {modeConfig[mode].data.items.map((item, i) => (
                                <motion.div
                                  key={item.label}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: i * 0.1 }}
                                  className="p-4 rounded-lg bg-white/3 border border-white/5"
                                >
                                  <p className="text-sm font-medium text-white mb-1">{item.label}</p>
                                  <p className="text-sm text-slate-400">{item.content}</p>
                                </motion.div>
                              ))}
                            </div>
                          </GlassCard>
                        </motion.div>
                      ) : null
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {generationState === "complete" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {(["offline", "online", "hybrid"] as const).map((mode, i) => {
                const { icon: Icon, data } = modeConfig[mode];
                return (
                  <GlassCard key={mode} hover onClick={() => setActiveTab(mode)}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <Icon className="w-5 h-5" style={{ color: data.color }} />
                        <h4 className="font-semibold text-white">{data.title}</h4>
                      </div>
                      <ul className="space-y-1.5">
                        {data.items.map((item) => (
                          <li key={item.label} className="text-xs text-slate-400 flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-violet-400 shrink-0" />
                            {item.label}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </GlassCard>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>

      <style>{`
        .input-field {
          width: 100%;
          padding: 0.625rem 0.875rem;
          border-radius: 0.5rem;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          font-size: 0.875rem;
          outline: none;
          transition: border-color 0.2s;
        }
        .input-field:focus {
          border-color: rgba(139, 92, 246, 0.5);
        }
        .input-field::placeholder {
          color: rgb(100 116 139);
        }
      `}</style>
    </PageTransition>
  );
}

function Field({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: ComponentType<{ className?: string }>;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-1.5">
        <Icon className="w-4 h-4 text-violet-400" />
        {label}
      </label>
      {children}
    </div>
  );
}
