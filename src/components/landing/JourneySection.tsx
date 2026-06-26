"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { journeyStages } from "@/lib/utils";

export default function JourneySection() {
  const [activeStage, setActiveStage] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const progressWidth = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />
        <motion.div
          style={{ opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.3, 0]) }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[100px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-6"
          >
            <span className="text-sm font-medium text-secondary">Your Growth Story</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-space font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4"
          >
            The{" "}
            <span className="gradient-text">Student Journey</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            Every milestone in your educational path unlocks new features and opportunities on ScholarNet.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Progress Line */}
          <div className="absolute top-16 left-0 right-0 h-0.5 bg-white/10 hidden md:block">
            <motion.div
              style={{ width: progressWidth }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-secondary to-accent"
            />
          </div>

          {/* Stage Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-0">
            {journeyStages.map((stage, i) => (
              <motion.div
                key={stage.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col items-center text-center md:px-3 relative group cursor-pointer"
                onClick={() => setActiveStage(i)}
              >
                {/* Dot */}
                <motion.div
                  whileHover={{ scale: 1.3 }}
                  animate={activeStage === i ? { scale: 1.2 } : { scale: 1 }}
                  className="relative z-10 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-xl mb-4 border-2 transition-all duration-300"
                  style={{
                    background: activeStage === i ? `${stage.color}30` : "rgba(255,255,255,0.05)",
                    borderColor: activeStage === i ? stage.color : "rgba(255,255,255,0.15)",
                    boxShadow: activeStage === i ? `0 0 20px ${stage.color}60` : "none",
                  }}
                >
                  {stage.icon}
                </motion.div>

                {/* Age label */}
                <div
                  className="text-xs font-bold mb-1 font-orbitron transition-colors"
                  style={{ color: activeStage === i ? stage.color : "rgba(255,255,255,0.5)" }}
                >
                  {stage.age}
                </div>

                {/* Title */}
                <div className="font-space font-semibold text-sm text-white mb-2">{stage.title}</div>

                {/* Description - expanded on active */}
                <motion.div
                  animate={{ height: activeStage === i ? "auto" : 0, opacity: activeStage === i ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <div
                    className="text-xs leading-relaxed px-2 py-3 rounded-xl mt-1"
                    style={{ background: `${stage.color}10`, color: "rgba(255,255,255,0.7)" }}
                  >
                    {stage.desc}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Active stage detail card */}
          <motion.div
            key={activeStage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-12 glass-card p-6 md:p-8"
            style={{ borderColor: `${journeyStages[activeStage].color}30` }}
          >
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div
                className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl flex-shrink-0"
                style={{ background: `${journeyStages[activeStage].color}20` }}
              >
                {journeyStages[activeStage].icon}
              </div>
              <div className="flex-1">
                <div
                  className="text-sm font-semibold mb-1"
                  style={{ color: journeyStages[activeStage].color }}
                >
                  {journeyStages[activeStage].age}
                </div>
                <h3 className="font-space font-bold text-2xl text-white mb-2">
                  Stage: {journeyStages[activeStage].title}
                </h3>
                <p className="text-white/60">{journeyStages[activeStage].desc}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Portfolio", "Clubs", "Skills", "Badges"].map((tag, j) => (
                  <div
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: `${journeyStages[activeStage].color}15`,
                      color: journeyStages[activeStage].color,
                      border: `1px solid ${journeyStages[activeStage].color}30`,
                    }}
                  >
                    {tag} {j === 0 ? "✓" : j <= activeStage ? "✓" : "🔒"}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
