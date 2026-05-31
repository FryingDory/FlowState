import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Bell,
  Palette,
  Building,
  Sparkles,
  Accessibility,
  Save,
} from "lucide-react";
import { PageTransition } from "../components/ui/PageTransition";
import { GlassCard } from "../components/ui/GlassCard";
import { GradientButton } from "../components/ui/GradientButton";
import { currentUser } from "../data/mockData";

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
        enabled ? "bg-violet-500" : "bg-white/10"
      }`}
    >
      <motion.div
        animate={{ x: enabled ? 20 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
      />
    </button>
  );
}

export default function Settings() {
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    assignments: true,
    attendance: true,
    recordings: false,
  });
  const [aiPrefs, setAiPrefs] = useState({
    autoAdapt: true,
    includeBreakouts: true,
    hybridFirst: true,
    detailedNotes: false,
  });
  const [accessibility, setAccessibility] = useState({
    highContrast: false,
    reducedMotion: false,
    largeText: false,
    captions: true,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <PageTransition>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-slate-400 mt-1">Manage your profile, preferences, and institution settings.</p>
        </div>

        <GlassCard>
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <User className="w-4 h-4 text-violet-400" />
            Profile
          </h3>
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-xl font-bold text-white shrink-0">
              {currentUser.avatar}
            </div>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-500">Full Name</label>
                <input defaultValue={currentUser.name} className="settings-input" />
              </div>
              <div>
                <label className="text-xs text-slate-500">Title</label>
                <input defaultValue={currentUser.title} className="settings-input" />
              </div>
              <div>
                <label className="text-xs text-slate-500">Department</label>
                <input defaultValue={currentUser.department} className="settings-input" />
              </div>
              <div>
                <label className="text-xs text-slate-500">Email</label>
                <input defaultValue="sarah.johnson@university.edu" className="settings-input" />
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <Bell className="w-4 h-4 text-violet-400" />
            Notifications
          </h3>
          <div className="space-y-3">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between py-2">
                <span className="text-sm text-slate-300 capitalize">
                  {key === "push" ? "Push Notifications" : `${key} Alerts`}
                </span>
                <Toggle
                  enabled={value}
                  onChange={() => setNotifications((p) => ({ ...p, [key]: !p[key as keyof typeof p] }))}
                />
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <Palette className="w-4 h-4 text-violet-400" />
            Theme
          </h3>
          <div className="flex gap-3">
            {[
              { name: "Dark", active: true, bg: "#070B14" },
              { name: "Midnight", active: false, bg: "#0f0f1a" },
              { name: "Deep Ocean", active: false, bg: "#0a1628" },
            ].map((theme) => (
              <button
                key={theme.name}
                className={`flex-1 p-4 rounded-xl border transition-all ${
                  theme.active
                    ? "border-violet-500/50 bg-violet-500/10"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                <div className="w-full h-8 rounded-lg mb-2" style={{ backgroundColor: theme.bg }} />
                <p className="text-sm text-white">{theme.name}</p>
              </button>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <Building className="w-4 h-4 text-violet-400" />
            Organization Settings
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-500">Organization</label>
              <input defaultValue="State University of Technology" className="settings-input" />
            </div>
            <div>
              <label className="text-xs text-slate-500">Program Period</label>
              <input defaultValue="Spring 2026" className="settings-input" />
            </div>
            <div>
              <label className="text-xs text-slate-500">Default Delivery Mode</label>
              <select className="settings-input" defaultValue="hybrid">
                <option value="online">Online</option>
                <option value="offline">Offline</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-500">Timezone</label>
              <select className="settings-input" defaultValue="est">
                <option value="est">Eastern Time (ET)</option>
                <option value="pst">Pacific Time (PT)</option>
                <option value="utc">UTC</option>
              </select>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-violet-400" />
            AI Lesson Preferences
          </h3>
          <div className="space-y-3">
            {[
              { key: "autoAdapt", label: "Auto-adapt lessons for all modes" },
              { key: "includeBreakouts", label: "Include breakout room plans" },
              { key: "hybridFirst", label: "Prioritize hybrid engagement strategies" },
              { key: "detailedNotes", label: "Generate detailed session notes" },
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between py-2">
                <span className="text-sm text-slate-300">{label}</span>
                <Toggle
                  enabled={aiPrefs[key as keyof typeof aiPrefs]}
                  onChange={() => setAiPrefs((p) => ({ ...p, [key]: !p[key as keyof typeof p] }))}
                />
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <Accessibility className="w-4 h-4 text-violet-400" />
            Accessibility Controls
          </h3>
          <div className="space-y-3">
            {[
              { key: "highContrast", label: "High contrast mode" },
              { key: "reducedMotion", label: "Reduce animations" },
              { key: "largeText", label: "Large text" },
              { key: "captions", label: "Auto-generate captions" },
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between py-2">
                <span className="text-sm text-slate-300">{label}</span>
                <Toggle
                  enabled={accessibility[key as keyof typeof accessibility]}
                  onChange={() => setAccessibility((p) => ({ ...p, [key]: !p[key as keyof typeof p] }))}
                />
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="flex justify-end">
          <GradientButton onClick={handleSave} size="lg">
            {saved ? (
              <>Settings Saved ✓</>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Changes
              </>
            )}
          </GradientButton>
        </div>
      </div>

      <style>{`
        .settings-input {
          width: 100%;
          margin-top: 0.25rem;
          padding: 0.625rem 0.875rem;
          border-radius: 0.5rem;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          font-size: 0.875rem;
          outline: none;
        }
        .settings-input:focus {
          border-color: rgba(139, 92, 246, 0.5);
        }
      `}</style>
    </PageTransition>
  );
}
