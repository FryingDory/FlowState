import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function GlassCard({ children, className = "", hover = false, onClick }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -2, borderColor: "rgba(139, 92, 246, 0.3)" } : undefined}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`glass rounded-xl p-5 shadow-lg shadow-black/20 ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
