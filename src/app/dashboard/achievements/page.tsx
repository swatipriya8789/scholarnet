"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Trophy, Star, Lock, TrendingUp, Award, Target, Zap } from "lucide-react";

const achievementData = [
  {
    category: "Coding",
    icon: "💻",
    color: "#4f8ef7",
    achievements: [
      { name: "First Line of Code", icon: "🌱", desc: "Write your very first program", rarity: "Common", earned: true, date: "Jan 2022" },
      { name: "Bug Slayer", icon: "🐛", desc: "Fix 50 bugs in your projects", rarity: "Rare", earned: true, date: "Mar 2023" },
      { name: "Coding Master", icon: "🏆", desc: "500+ lines of production code", rarity: "Legendary", earned: true, date: "Nov 2024" },
      { name: "Open Source Hero", icon: "⚡", desc: "Contribute to 10 open source projects", rarity: "Epic", earned: false, progress: 60 },
    ],
  },
  {
    category: "Networking",
    icon: "🌐",
    color: "#8b5cf6",
    achievements: [
      { name: "First Connection", icon: "🤝", desc: "Connect with your first student", rarity: "Common", earned: true, date: "Feb 2022" },
      { name: "Networker", icon: "🌍", desc: "Connect with 100+ students", rarity: "Rare", earned: true, date: "Sep 2023" },
      { name: "Global Connector", icon: "🌏", desc: "Connect with students from 10 countries", rarity: "Epic", earned: true, date: "Jan 2024" },
      { name: "Influencer", icon: "📡", desc: "Reach 1000 connections", rarity: "Legendary", earned: false, progress: 34 },
    ],
  },
  {
    category: "Leadership",
    icon: "👑",
    color: "#f97316",
    achievements: [
      { name: "Club Joiner", icon: "🏅", desc: "Join your first club", rarity: "Common", earned: true, date: "Mar 2022" },
      { name: "Club Leader", icon: "👑", desc: "Lead a club for 6+ months", rarity: "Rare", earned: true, date: "Jun 2024" },
      { name: "Hackathon Hero", icon: "💻", desc: "Win 3 hackathons", rarity: "Epic", earned: false, progress: 66 },
      { name: "Mentor", icon: "🎓", desc: "Mentor 10 younger students", rarity: "Legendary", earned: false, progress: 30 },
    ],
  },
  {
    category: "Learning",
    icon: "📚",
    color: "#10b981",
    achievements: [
      { name: "Skill Starter", icon: "🌱", desc: "Earn your first skill badge", rarity: "Common", earned: true, date: "Jan 2022" },
      { name: "Skill Seeker", icon: "⚡", desc: "Earn 40+ skill badges", rarity: "Rare", earned: true, date: "Oct 2024" },
      { name: "Renaissance Student", icon: "🎨", desc: "Earn skills in 5+ categories", rarity: "Epic", earned: true, date: "Dec 2024" },
      { name: "Polymath", icon: "🧠", desc: "Earn 100+ skill badges", rarity: "Legendary", earned: false, progress: 47 },
    ],
  },
];

const rarityConfig: Record<string, { color: string; glow: string }> = {
  Legendary: { color: "#f97316", glow: "0 0 30px #f9731640" },
  Epic: { color: "#8b5cf6", glow: "0 0 20px #8b5cf630" },
  Rare: { color: "#4f8ef7", glow: "0 0 15px #4f8ef720" },
  Common: { color: "#6b7280", glow: "none" },
};

export default function AchievementsPage() {
  const [filter, setFilter] = useState("all");

  const totalEarned = achievementData.flatMap(c => c.achievements).filter(a => a.earned).length;
  const totalAchievements = achievementData.flatMap(c => c.achievements).length;

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-space font-bold text-2xl md:text-3xl text-white mb-1 flex items-center gap-3">
          <Trophy className="w-7 h-7 text-yellow-400" />
          Achievement Hall
        </h1>
        <p className="text-white/50 text-sm">
          {totalEarned}/{totalAchievements} achievements earned · Keep pushing your limits
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Earned", value: totalEarned, icon: Trophy, color: "#f97316" },
          { label: "Legendary", value: achievementData.flatMap(c => c.achievements).filter(a => a.earned && a.rarity === "Legendary").length, icon: Star, color: "#f97316" },
          { label: "Epic", value: achievementData.flatMap(c => c.achievements).filter(a => a.earned && a.rarity === "Epic").length, icon: Award, color: "#8b5cf6" },
          { label: "Completion", value: `${Math.round(totalEarned / totalAchievements * 100)}%`, icon: Target, color: "#4f8ef7" },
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

      {/* Filter */}
      <div className="flex gap-2 mb-6">
        {["all", "earned", "locked"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize transition-all ${
              filter === f ? "bg-primary text-white" : "glass border border-white/10 text-white/60 hover:text-white"
            }`}
          >
            {f === "all" ? "All" : f === "earned" ? "Earned" : "In Progress"}
          </button>
        ))}
      </div>

      {/* Achievement Categories */}
      <div className="space-y-8">
        {achievementData.map((category, catIdx) => {
          const filtered = category.achievements.filter(a =>
            filter === "all" || (filter === "earned" ? a.earned : !a.earned)
          );
          if (filtered.length === 0) return null;
          return (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIdx * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{category.icon}</span>
                <h2 className="font-space font-bold text-lg text-white">{category.category}</h2>
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-xs text-white/40">
                  {category.achievements.filter(a => a.earned).length}/{category.achievements.length}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filtered.map((achievement, i) => {
                  const rarity = rarityConfig[achievement.rarity];
                  return (
                    <motion.div
                      key={achievement.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: catIdx * 0.1 + i * 0.05, type: "spring" }}
                      whileHover={achievement.earned ? { y: -4, scale: 1.03 } : {}}
                      className={`glass-card p-5 text-center relative overflow-hidden ${!achievement.earned ? "opacity-50" : "cursor-pointer"}`}
                      style={achievement.earned ? { boxShadow: rarity.glow } : {}}
                    >
                      {!achievement.earned && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-2xl z-10">
                          <Lock className="w-6 h-6 text-white/30" />
                        </div>
                      )}
                      <motion.div
                        animate={achievement.earned ? { y: [0, -4, 0] } : {}}
                        transition={{ duration: 2 + i * 0.3, repeat: Infinity }}
                        className="text-4xl mb-3"
                      >
                        {achievement.icon}
                      </motion.div>
                      <h4 className="font-space font-bold text-xs text-white mb-1">{achievement.name}</h4>
                      <p className="text-white/50 text-[10px] mb-3">{achievement.desc}</p>
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{ background: `${rarity.color}20`, color: rarity.color, border: `1px solid ${rarity.color}30` }}
                      >
                        {achievement.rarity}
                      </span>
                      {achievement.earned && achievement.date && (
                        <div className="mt-2 text-[9px] text-white/30">Earned {achievement.date}</div>
                      )}
                      {"progress" in achievement && !achievement.earned && (
                        <div className="mt-3">
                          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${achievement.progress}%`, background: rarity.color }}
                            />
                          </div>
                          <div className="text-[9px] text-white/30 mt-1">{achievement.progress}% complete</div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
