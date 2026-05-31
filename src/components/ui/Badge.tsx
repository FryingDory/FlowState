interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "live" | "online" | "offline" | "hybrid" | "success" | "warning";
  className?: string;
}

const variants = {
  default: "bg-white/10 text-slate-300 border-white/10",
  live: "bg-red-500/20 text-red-400 border-red-500/30",
  online: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  offline: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  hybrid: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  success: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  warning: "bg-amber-500/20 text-amber-400 border-amber-500/30",
};

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}>
      {variant === "live" && (
        <span className="w-1.5 h-1.5 rounded-full bg-red-400 mr-1.5 live-pulse" />
      )}
      {children}
    </span>
  );
}

export function ModeBadge({ mode }: { mode: "Online" | "Offline" | "Hybrid" }) {
  const variant = mode.toLowerCase() as "online" | "offline" | "hybrid";
  return <Badge variant={variant}>{mode}</Badge>;
}
