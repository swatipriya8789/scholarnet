"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { GraduationCap } from "lucide-react";

// Pre-defined particle configs — fixed values avoid SSR/hydration mismatch
const PARTICLES = [
  { x: "5vw",  dur: 4.2, delay: 0.1 }, { x: "12vw", dur: 6.1, delay: 0.8 },
  { x: "19vw", dur: 5.3, delay: 1.5 }, { x: "26vw", dur: 7.0, delay: 0.3 },
  { x: "33vw", dur: 4.8, delay: 2.1 }, { x: "40vw", dur: 6.5, delay: 0.6 },
  { x: "47vw", dur: 5.0, delay: 1.2 }, { x: "54vw", dur: 7.2, delay: 2.7 },
  { x: "61vw", dur: 4.5, delay: 0.9 }, { x: "68vw", dur: 6.8, delay: 1.8 },
  { x: "75vw", dur: 5.5, delay: 0.4 }, { x: "82vw", dur: 4.1, delay: 2.4 },
  { x: "89vw", dur: 6.3, delay: 1.1 }, { x: "96vw", dur: 5.7, delay: 0.7 },
  { x: "8vw",  dur: 7.5, delay: 2.0 }, { x: "22vw", dur: 4.9, delay: 1.6 },
  { x: "38vw", dur: 6.2, delay: 0.2 }, { x: "55vw", dur: 5.1, delay: 2.9 },
  { x: "72vw", dur: 4.7, delay: 1.3 }, { x: "91vw", dur: 6.6, delay: 0.5 },
] as const;

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const steps = [8, 12, 7, 15, 10, 14, 9, 11, 13, 7];
    let idx = 0;
    const timer = setInterval(() => {
      setProgress((p) => {
        const next = p + (steps[idx++ % steps.length] ?? 10);
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] bg-[#060612] flex flex-col items-center justify-center"
        >
          {/* Background particles */}
          <div className="absolute inset-0 overflow-hidden">
            {PARTICLES.map((p, i) => (
              <motion.div
                key={i}
                initial={{ y: "110vh", x: p.x, opacity: 0 }}
                animate={{ y: "-10vh", opacity: [0, 1, 1, 0] }}
                transition={{ duration: p.dur, delay: p.delay, repeat: Infinity }}
                className="absolute w-1 h-1 rounded-full"
                style={{ background: ["#4f8ef7", "#8b5cf6", "#06b6d4"][i % 3] }}
              />
            ))}
          </div>

          {/* Logo */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="mb-8"
          >
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow-lg">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-orbitron font-bold text-3xl gradient-text mb-2"
          >
            ScholarNet
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-white/50 text-sm mb-12 font-space"
          >
            Building the future of student networking...
          </motion.div>

          {/* Progress bar */}
          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: "linear" }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-3 text-white/30 text-xs font-orbitron"
          >
            {Math.round(Math.min(progress, 100))}%
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
