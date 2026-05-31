import { motion } from "framer-motion";
import {
  PenLine,
  Sparkles,
  Radio,
  Handshake,
  BarChart3,
} from "lucide-react";
import { workflowSteps } from "../../data/mockData";

const iconMap = {
  design: PenLine,
  adapt: Sparkles,
  deliver: Radio,
  engage: Handshake,
  track: BarChart3,
};

export function UserFlowSection() {
  return (
    <div className="glass rounded-xl p-6 shadow-lg shadow-black/20">
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-widest text-violet-400 uppercase mb-1">
          How EduBridge Works
        </p>
        <h3 className="text-lg font-semibold text-white">End-to-End Workflow</h3>
      </div>

      <div className="flex flex-col lg:flex-row items-stretch gap-3">
        {workflowSteps.map((step, index) => {
          const Icon = iconMap[step.icon as keyof typeof iconMap];
          return (
            <div key={step.step} className="flex flex-col lg:flex-row items-center flex-1 min-w-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4, borderColor: "rgba(139, 92, 246, 0.4)" }}
                className="glass-strong rounded-xl p-4 flex-1 w-full text-center lg:text-left"
              >
                <div className="flex flex-col lg:flex-row items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/30 to-blue-500/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-violet-300" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                      Step {step.step}
                    </p>
                    <p className="text-sm font-semibold text-white truncate">{step.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5 hidden xl:block">{step.description}</p>
                  </div>
                </div>
              </motion.div>
              {index < workflowSteps.length - 1 && (
                <div className="hidden lg:flex items-center px-1 text-slate-600 shrink-0">
                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-violet-400"
                  >
                    →
                  </motion.span>
                </div>
              )}
              {index < workflowSteps.length - 1 && (
                <div className="lg:hidden text-slate-600 py-1">↓</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
