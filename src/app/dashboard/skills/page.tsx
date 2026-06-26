"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import dynamic from "next/dynamic";
import { Zap, Star, TrendingUp, Lock, ChevronRight, Plus, Target } from "lucide-react";

const SkillTreeScene = dynamic(() => import("@/components/three/SkillTreeScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-full border-2 border-primary/50 border-t-primary animate-spin" />
        <span className="text-white/50 text-sm">Loading Skill Tree…</span>
      </div>
    </div>
  ),
});

const skillCategories = [
  {
    name: "Programming Languages",
    color: "#4f8ef7",
    icon: "💻",
    skills: [
      { name: "Python", level: 85, xp: 8500, maxXp: 10000, unlocked: true },
      { name: "JavaScript", level: 91, xp: 9100, maxXp: 10000, unlocked: true },
      { name: "TypeScript", level: 78, xp: 7800, maxXp: 10000, unlocked: true },
      { name: "Rust", level: 20, xp: 2000, maxXp: 10000, unlocked: false },
    ],
  },
  {
    name: "AI & Machine Learning",
    color: "#8b5cf6",
    icon: "🧠",
    skills: [
      { name: "Machine Learning", level: 72, xp: 7200, maxXp: 10000, unlocked: true },
      { name: "Deep Learning", level: 58, xp: 5800, maxXp: 10000, unlocked: true },
      { name: "NLP", level: 60, xp: 6000, maxXp: 10000, unlocked: true },
      { name: "Computer Vision", level: 35, xp: 3500, maxXp: 10000, unlocked: false },
    ],
  },
  {
    name: "Web Development",
    color: "#06b6d4",
    icon: "🌐",
    skills: [
      { name: "React", level: 88, xp: 8800, maxXp: 10000, unlocked: true },
      { name: "Next.js", level: 82, xp: 8200, maxXp: 10000, unlocked: true },
      { name: "Node.js", level: 75, xp: 7500, maxXp: 10000, unlocked: true },
      { name: "GraphQL", level: 45, xp: 4500, maxXp: 10000, unlocked: false },
    ],
  },
  {
    name: "DevOps & Tools",
    color: "#f97316",
    icon: "⚙️",
    skills: [
      { name: "Git/GitHub", level: 94, xp: 9400, maxXp: 10000, unlocked: true },
      { name: "Docker", level: 68, xp: 6800, maxXp: 10000, unlocked: true },
      { name: "CI/CD", level: 55, xp: 5500, maxXp: 10000, unlocked: false },
      { name: "Kubernetes", level: 15, xp: 1500, maxXp: 10000, unlocked: false },
    ],
  },
];

function SkillRow({ skill, color }: {
  skill: { name: string; level: number; xp: number; maxXp: number; unlocked: boolean };
  color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={`flex items-center gap-4 p-3 rounded-xl transition-all ${skill.unlocked ? "hover:bg-white/5 cursor-pointer" : "opacity-40"}`}
    >
      {!skill.unlocked && <Lock className="w-4 h-4 text-white/30 flex-shrink-0" />}
      {skill.unlocked && (
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-orbitron font-bold text-xs"
          style={{ background: `${color}20`, color }}
        >
          {skill.level}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between mb-1.5">
          <span className="text-sm font-medium text-white">{skill.name}</span>
          <span className="text-xs text-white/40">{skill.xp.toLocaleString()} / {skill.maxXp.toLocaleString()} XP</span>
        </div>
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${(skill.xp / skill.maxXp) * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-full rounded-full"
            style={{ background: skill.unlocked ? `linear-gradient(90deg, ${color}, ${color}88)` : "#333355" }}
          />
        </div>
      </div>
      {skill.unlocked && <ChevronRight className="w-4 h-4 text-white/30 flex-shrink-0" />}
    </motion.div>
  );
}

export default function SkillsPage() {
  const [view, setView] = useState<"tree" | "list">("tree");

  const totalSkills = skillCategories.flatMap(c => c.skills).filter(s => s.unlocked).length;
  const avgLevel = Math.round(
    skillCategories.flatMap(c => c.skills).filter(s => s.unlocked)
      .reduce((acc, s) => acc + s.level, 0) / totalSkills
  );

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="font-space font-bold text-2xl md:text-3xl text-white flex items-center gap-3">
            <Zap className="w-7 h-7 text-primary" />
            Skill Tree
          </h1>
          <p className="text-white/50 text-sm mt-1">{totalSkills} skills unlocked · Average level {avgLevel}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex p-1 glass-card rounded-xl">
            <button
              onClick={() => setView("tree")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${view === "tree" ? "bg-primary text-white" : "text-white/50"}`}
            >
              3D View
            </button>
            <button
              onClick={() => setView("list")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${view === "list" ? "bg-primary text-white" : "text-white/50"}`}
            >
              List View
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Skills Earned", value: totalSkills, icon: Zap, color: "#4f8ef7" },
          { label: "Avg Level", value: avgLevel, icon: Star, color: "#f97316" },
          { label: "Total XP", value: "47.2K", icon: TrendingUp, color: "#8b5cf6" },
          { label: "In Progress", value: skillCategories.flatMap(c => c.skills).filter(s => !s.unlocked).length, icon: Target, color: "#06b6d4" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-4 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-16 h-16 rounded-full blur-2xl opacity-20" style={{ background: stat.color }} />
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3" style={{ background: `${stat.color}20` }}>
              <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
            </div>
            <div className="font-orbitron font-bold text-xl text-white">{stat.value}</div>
            <div className="text-xs text-white/50">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {view === "tree" ? (
        /* 3D Skill Tree */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card overflow-hidden"
          style={{ height: "60vh", minHeight: "400px" }}
        >
          <div className="p-3 border-b border-white/10 flex items-center justify-between">
            <span className="text-xs text-white/50">Interactive 3D Skill Tree · Drag to rotate</span>
            <div className="flex items-center gap-3">
              {[
                { label: "Unlocked", color: "#4f8ef7" },
                { label: "In Progress", color: "#333355" },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                  <span className="text-xs text-white/40">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="h-full">
            <SkillTreeScene />
          </div>
        </motion.div>
      ) : (
        /* List View */
        <div className="space-y-4">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIdx * 0.08 }}
              className="glass-card overflow-hidden"
            >
              <div className="flex items-center gap-3 p-5 border-b border-white/10">
                <span className="text-2xl">{category.icon}</span>
                <div>
                  <h3 className="font-space font-bold text-sm text-white">{category.name}</h3>
                  <span className="text-xs text-white/40">
                    {category.skills.filter(s => s.unlocked).length}/{category.skills.length} unlocked
                  </span>
                </div>
                <div className="ml-auto">
                  <div className="h-1.5 w-20 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(category.skills.filter(s => s.unlocked).length / category.skills.length) * 100}%`,
                        background: category.color,
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="p-3 space-y-1">
                {category.skills.map((skill) => (
                  <SkillRow key={skill.name} skill={skill} color={category.color} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
