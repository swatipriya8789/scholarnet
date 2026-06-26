"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { careers } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

const careerDetails: Record<string, { desc: string; skills: string[]; avgSalary: string; growth: string }> = {
  "AI Engineer": {
    desc: "Design and deploy intelligent systems. Work at the frontier of machine learning and deep learning.",
    skills: ["Python", "TensorFlow", "MLOps", "Statistics"],
    avgSalary: "$165K",
    growth: "+32%",
  },
  "Software Dev": {
    desc: "Build the software that powers the world. From mobile apps to enterprise systems.",
    skills: ["JavaScript", "React", "Node.js", "SQL"],
    avgSalary: "$128K",
    growth: "+25%",
  },
  "Entrepreneur": {
    desc: "Create companies from scratch. Identify problems and build products that change lives.",
    skills: ["Business", "Marketing", "Leadership", "Finance"],
    avgSalary: "Unlimited",
    growth: "∞",
  },
  "Data Scientist": {
    desc: "Extract insights from massive datasets to drive business decisions and discover patterns.",
    skills: ["Python", "ML", "SQL", "Visualization"],
    avgSalary: "$142K",
    growth: "+28%",
  },
  "UX Designer": {
    desc: "Craft beautiful, intuitive experiences that millions of users interact with daily.",
    skills: ["Figma", "Research", "Prototyping", "Psychology"],
    avgSalary: "$112K",
    growth: "+22%",
  },
  "Fin Analyst": {
    desc: "Analyze financial markets, build models, and guide investment strategies for major firms.",
    skills: ["Excel", "Python", "Valuation", "Economics"],
    avgSalary: "$95K",
    growth: "+18%",
  },
};

const connections = [
  [0, 1], [0, 3], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5],
];

export default function CareerSection() {
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);

  return (
    <section id="careers" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/5 rounded-full blur-[100px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6"
          >
            <span className="text-sm font-medium text-accent">Explore Your Future</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-space font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4"
          >
            Career{" "}
            <span className="gradient-text">Explorer</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            Visualize your career path with AI-guided roadmaps. Click any node to explore.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Career Map */}
          <div className="flex-1 relative h-[500px]">
            {/* SVG connection lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {connections.map(([from, to], i) => {
                const f = careers[from];
                const t = careers[to];
                return (
                  <motion.line
                    key={i}
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    x1={`${f.x}%`}
                    y1={`${f.y}%`}
                    x2={`${t.x}%`}
                    y2={`${t.y}%`}
                    stroke="url(#lineGrad)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    opacity="0.3"
                  />
                );
              })}
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4f8ef7" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>

            {/* Career Nodes */}
            {careers.map((career, i) => (
              <motion.button
                key={career.title}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.1 }}
                onClick={() => setSelectedCareer(career.title)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 cursor-pointer"
                style={{ left: `${career.x}%`, top: `${career.y}%` }}
              >
                <motion.div
                  animate={{
                    boxShadow: selectedCareer === career.title
                      ? [`0 0 20px ${career.color}80`, `0 0 40px ${career.color}80`, `0 0 20px ${career.color}80`]
                      : `0 0 15px ${career.color}40`,
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-xl md:text-2xl border-2 transition-all"
                  style={{
                    background: `${career.color}20`,
                    borderColor: selectedCareer === career.title ? career.color : `${career.color}40`,
                  }}
                >
                  {career.icon}
                </motion.div>
                <span
                  className="text-xs font-semibold whitespace-nowrap"
                  style={{ color: selectedCareer === career.title ? career.color : "rgba(255,255,255,0.7)" }}
                >
                  {career.title}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Career Detail Panel */}
          <div className="lg:w-80">
            {selectedCareer ? (
              <motion.div
                key={selectedCareer}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-6"
                style={{
                  borderColor: `${careers.find(c => c.title === selectedCareer)?.color}40`,
                  boxShadow: `0 0 40px ${careers.find(c => c.title === selectedCareer)?.color}20`,
                }}
              >
                {(() => {
                  const career = careers.find(c => c.title === selectedCareer)!;
                  const detail = careerDetails[selectedCareer];
                  return (
                    <>
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4"
                        style={{ background: `${career.color}20` }}
                      >
                        {career.icon}
                      </div>
                      <h3 className="font-space font-bold text-xl text-white mb-2">{selectedCareer}</h3>
                      <p className="text-white/60 text-sm leading-relaxed mb-5">{detail.desc}</p>

                      <div className="grid grid-cols-2 gap-3 mb-5">
                        <div className="glass rounded-xl p-3 text-center">
                          <div className="font-orbitron font-bold text-base" style={{ color: career.color }}>
                            {detail.avgSalary}
                          </div>
                          <div className="text-xs text-white/50 mt-0.5">Avg Salary</div>
                        </div>
                        <div className="glass rounded-xl p-3 text-center">
                          <div className="font-orbitron font-bold text-base text-green-400">
                            {detail.growth}
                          </div>
                          <div className="text-xs text-white/50 mt-0.5">Job Growth</div>
                        </div>
                      </div>

                      <div className="mb-5">
                        <div className="text-xs text-white/50 mb-2 font-semibold uppercase tracking-wide">Key Skills</div>
                        <div className="flex flex-wrap gap-2">
                          {detail.skills.map(s => (
                            <span
                              key={s}
                              className="text-xs px-2.5 py-1 rounded-full"
                              style={{ background: `${career.color}15`, color: career.color }}
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        className="w-full py-2.5 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2"
                        style={{ background: `linear-gradient(135deg, ${career.color}60, ${career.color}30)` }}
                      >
                        Explore Path <ArrowRight className="w-4 h-4" />
                      </button>
                    </>
                  );
                })()}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-card p-8 text-center"
              >
                <div className="text-5xl mb-4">🗺️</div>
                <h3 className="font-space font-semibold text-white mb-2">Career Map</h3>
                <p className="text-white/50 text-sm">Click any career node on the map to explore details, salary, and learning paths.</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
