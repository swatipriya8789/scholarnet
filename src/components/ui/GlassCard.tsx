"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  glowColor?: string;
  delay?: number;
}

export default function GlassCard({
  children,
  className,
  hover = true,
  glow = false,
  glowColor = "rgba(79, 142, 247, 0.3)",
  delay = 0,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -4, scale: 1.02 } : undefined}
      className={cn(
        "glass-card p-6 relative overflow-hidden",
        glow && "animate-hologram",
        className
      )}
      style={glow ? { boxShadow: `0 0 30px ${glowColor}` } : undefined}
    >
      {children}
    </motion.div>
  );
}
