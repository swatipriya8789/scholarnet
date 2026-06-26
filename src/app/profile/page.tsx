"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import {
  MapPin, School, Calendar, Link as LinkIcon,
  GitBranch, Globe, Edit3, Plus, Check, Users, Star,
  FolderOpen, Award, Zap, ExternalLink, Eye, Heart,
  ChevronDown, ChevronUp, Trophy, Target, Code,
  BookOpen, MessageSquare, Share2, MoreHorizontal,
  Sparkles, TrendingUp, Clock
} from "lucide-react";

const skillCategories = [
  {
    name: "Programming",
    color: "#4f8ef7",
    skills: [
      { name: "Python", level: 85, endorsed: 42 },
      { name: "JavaScript", level: 91, endorsed: 38 },
      { name: "TypeScript", level: 78, endorsed: 29 },
      { name: "React", level: 88, endorsed: 35 },
    ],
  },
  {
    name: "AI & ML",
    color: "#8b5cf6",
    skills: [
      { name: "Machine Learning", level: 72, endorsed: 18 },
      { name: "TensorFlow", level: 65, endorsed: 15 },
      { name: "NLP", level: 60, endorsed: 11 },
    ],
  },
  {
    name: "Tools",
    color: "#06b6d4",
    skills: [
      { name: "Git/GitHub", level: 94, endorsed: 51 },
      { name: "Docker", level: 68, endorsed: 22 },
      { name: "Figma", level: 75, endorsed: 30 },
    ],
  },
];

const projects = [
  {
    title: "NeuralChat AI",
    desc: "Real-time AI chat with emotional intelligence, multi-language support, and sentiment analysis.",
    tags: ["Python", "TensorFlow", "React", "NLP"],
    stars: 342,
    views: 8900,
    likes: 1240,
    color: "#4f8ef7",
    emoji: "🧠",
    featured: true,
    github: "#",
    live: "#",
    year: "2025",
  },
  {
    title: "EduTrack Platform",
    desc: "AI-powered learning tracker that adapts to student performance with real-time analytics.",
    tags: ["Next.js", "PostgreSQL", "Python", "Charts"],
    stars: 187,
    views: 4200,
    likes: 612,
    color: "#8b5cf6",
    emoji: "📚",
    featured: false,
    github: "#",
    live: "#",
    year: "2024",
  },
  {
    title: "GreenVest",
    desc: "ESG investment platform for Gen-Z with sustainability scoring and portfolio management.",
    tags: ["React", "Node.js", "MongoDB", "D3.js"],
    stars: 98,
    views: 2100,
    likes: 334,
    color: "#10b981",
    emoji: "🌱",
    featured: false,
    github: "#",
    live: null,
    year: "2024",
  },
];

const achievements = [
  { name: "Coding Master", icon: "🏆", desc: "500+ lines of production code", rarity: "Legendary", color: "#f97316" },
  { name: "Global Connector", icon: "🌍", desc: "Connected with 300+ students", rarity: "Epic", color: "#8b5cf6" },
  { name: "Project Pioneer", icon: "🚀", desc: "Launched 10+ projects", rarity: "Epic", color: "#4f8ef7" },
  { name: "Skill Seeker", icon: "⚡", desc: "Earned 40+ skills", rarity: "Rare", color: "#06b6d4" },
  { name: "Club Leader", icon: "👑", desc: "Led a club for 6 months", rarity: "Rare", color: "#ec4899" },
  { name: "Top Contributor", icon: "⭐", desc: "100+ community contributions", rarity: "Rare", color: "#10b981" },
  { name: "Early Adopter", icon: "🌟", desc: "Joined in the first 1000", rarity: "Common", color: "#f97316" },
  { name: "Hackathon Hero", icon: "💻", desc: "Won 3 hackathons", rarity: "Epic", color: "#4f8ef7" },
];

const clubs = [
  { name: "AI Research Club", role: "Co-Founder", members: "2.4K", icon: "🤖", color: "#4f8ef7", since: "2023" },
  { name: "FinTech Society", role: "Member", members: "18K", icon: "📈", color: "#10b981", since: "2024" },
  { name: "Open Source Collective", role: "Contributor", members: "34K", icon: "💻", color: "#8b5cf6", since: "2024" },
];

const connections = [
  { name: "Priya Patel", avatar: "PP", school: "Stanford", color: "#06b6d4" },
  { name: "Marcus Chen", avatar: "MC", school: "Innovation Academy", color: "#8b5cf6" },
  { name: "Kai Tanaka", avatar: "KT", school: "STEM School", color: "#f97316" },
  { name: "Zoe Williams", avatar: "ZW", school: "Tech College", color: "#ec4899" },
  { name: "Ethan Park", avatar: "EP", school: "STEM Institute", color: "#10b981" },
  { name: "Luna Park", avatar: "LP", school: "Korea Science", color: "#4f8ef7" },
];

const rarityColors: Record<string, string> = {
  Legendary: "#f97316",
  Epic: "#8b5cf6",
  Rare: "#4f8ef7",
  Common: "#06b6d4",
};

function SkillBar({ skill, color }: { skill: { name: string; level: number; endorsed: number }; color: string }) {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-white/80">{skill.name}</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/40">{skill.endorsed} endorsements</span>
          <span className="text-xs font-semibold" style={{ color }}>{skill.level}%</span>
        </div>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
        />
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const [following, setFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState("projects");
  const [expandedSkill, setExpandedSkill] = useState<string | null>("Programming");

  const tabs = [
    { id: "projects", label: "Projects", icon: FolderOpen, count: 12 },
    { id: "achievements", label: "Achievements", icon: Trophy, count: 24 },
    { id: "skills", label: "Skills", icon: Zap, count: 47 },
    { id: "clubs", label: "Clubs", icon: BookOpen, count: 3 },
    { id: "connections", label: "Connections", icon: Users, count: 342 },
  ];

  return (
    <div className="min-h-screen">
      {/* Banner */}
      <div className="relative h-52 md:h-64 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d0d2b] via-[#0a1a3a] to-[#060612]" />
        {/* Animated gradient blobs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 40, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -top-20 -left-20 w-80 h-80 bg-primary/20 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], x: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute -bottom-20 right-0 w-80 h-80 bg-secondary/20 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
          className="absolute top-10 right-1/3 w-60 h-60 bg-accent/10 rounded-full blur-[60px]"
        />
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-grid opacity-20" />
        {/* Floating particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              background: ["#4f8ef7", "#8b5cf6", "#06b6d4"][i % 3],
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
        {/* Edit banner button */}
        <button className="absolute top-4 right-4 w-9 h-9 glass rounded-xl border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors">
          <Edit3 className="w-4 h-4" />
        </button>
      </div>

      {/* Profile Header */}
      <div className="px-4 md:px-8 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-16 mb-6">
          {/* Avatar */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="relative"
          >
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-orbitron font-bold text-4xl text-white border-4 border-[#060612] shadow-glow">
              AR
            </div>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-green-500 border-2 border-[#060612] flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-white" />
            </div>
          </motion.div>

          {/* Actions */}
          <div className="sm:ml-auto flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setFollowing(!following)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                following
                  ? "bg-white/10 border border-white/20 text-white"
                  : "bg-gradient-to-r from-primary to-secondary text-white shadow-glow"
              }`}
            >
              {following ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {following ? "Connected" : "Connect"}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold glass border border-white/10 text-white"
            >
              <MessageSquare className="w-4 h-4" />
              Message
            </motion.button>
            <button className="w-10 h-10 glass rounded-xl border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Profile Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1 className="font-space font-bold text-2xl md:text-3xl text-white">Aria Rivera</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30">
              ✦ Pioneer
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-orange-500/20 text-orange-400 border border-orange-500/30">
              🏆 Top 1%
            </span>
          </div>
          <p className="text-white/70 text-base mb-3">
            AI/ML Developer & Researcher · Building the future with code and data science 🚀
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/50">
            <span className="flex items-center gap-1.5"><School className="w-4 h-4" /> MIT Lab High School</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Boston, MA</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Age 17 · Class of 2026</span>
            <a href="#" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Globe className="w-4 h-4" /> aria.builds
            </a>
          </div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-4 gap-4 p-4 glass-card mb-6"
        >
          {[
            { label: "Connections", value: "342", icon: Users, color: "#4f8ef7" },
            { label: "Projects", value: "12", icon: FolderOpen, color: "#8b5cf6" },
            { label: "Stars Earned", value: "2.8K", icon: Star, color: "#f97316" },
            { label: "Profile Views", value: "18.4K", icon: Eye, color: "#10b981" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-orbitron font-bold text-lg md:text-2xl" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-xs text-white/50 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Tabs */}
        <div className="flex overflow-x-auto gap-1 mb-6 pb-1 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? "bg-primary/20 text-primary border border-primary/30"
                  : "text-white/50 hover:text-white hover:bg-white/10"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === tab.id ? "bg-primary/30" : "bg-white/10"}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {/* Projects */}
          {activeTab === "projects" && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
            >
              {projects.map((project, i) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="glass-card p-5 relative overflow-hidden group cursor-pointer"
                  style={{
                    boxShadow: `0 0 0 1px ${project.color}20`,
                  }}
                >
                  {project.featured && (
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                      ⭐ Featured
                    </div>
                  )}
                  <motion.div
                    animate={{ opacity: [0.05, 0.12, 0.05] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute inset-0 rounded-2xl"
                    style={{ background: `radial-gradient(circle at 0% 0%, ${project.color}, transparent 60%)` }}
                  />
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                    style={{ background: `${project.color}20` }}
                  >
                    {project.emoji}
                  </div>
                  <h3 className="font-space font-bold text-base text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2 py-0.5 rounded-full"
                        style={{ background: `${project.color}15`, color: project.color }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <div className="flex items-center gap-3 text-xs text-white/50">
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400" /> {project.stars}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" /> {project.views.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3 text-red-400" /> {project.likes.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        className="text-white/40 hover:text-white transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <GitBranch className="w-4 h-4" />
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          className="text-white/40 hover:text-white transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              {/* Add project card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: projects.length * 0.08 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-card p-5 border-dashed border-white/20 flex flex-col items-center justify-center gap-3 cursor-pointer min-h-[240px] group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 group-hover:bg-primary/20 border border-white/10 group-hover:border-primary/30 flex items-center justify-center transition-all">
                  <Plus className="w-5 h-5 text-white/40 group-hover:text-primary transition-colors" />
                </div>
                <span className="text-sm text-white/40 group-hover:text-white/60 transition-colors">Add New Project</span>
              </motion.div>
            </motion.div>
          )}

          {/* Achievements */}
          {activeTab === "achievements" && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {achievements.map((achievement, i) => (
                  <motion.div
                    key={achievement.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.06, type: "spring", stiffness: 200 }}
                    whileHover={{ y: -4, scale: 1.05 }}
                    className="glass-card p-5 text-center relative overflow-hidden cursor-pointer group"
                  >
                    <motion.div
                      animate={{ opacity: [0.05, 0.15, 0.05] }}
                      transition={{ duration: 3 + i * 0.5, repeat: Infinity }}
                      className="absolute inset-0 rounded-2xl"
                      style={{ background: `radial-gradient(circle, ${achievement.color}, transparent 70%)` }}
                    />
                    <div className="relative z-10">
                      <motion.div
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 2 + i * 0.3, repeat: Infinity }}
                        className="text-4xl mb-3"
                      >
                        {achievement.icon}
                      </motion.div>
                      <h4 className="font-space font-bold text-xs text-white mb-1">{achievement.name}</h4>
                      <p className="text-white/50 text-[10px] mb-3">{achievement.desc}</p>
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{
                          background: `${rarityColors[achievement.rarity]}20`,
                          color: rarityColors[achievement.rarity],
                          border: `1px solid ${rarityColors[achievement.rarity]}30`,
                        }}
                      >
                        {achievement.rarity}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Skills */}
          {activeTab === "skills" && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {skillCategories.map((category) => (
                <div key={category.name} className="glass-card overflow-hidden">
                  <button
                    onClick={() => setExpandedSkill(expandedSkill === category.name ? null : category.name)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: `${category.color}20` }}
                      >
                        <Zap className="w-4 h-4" style={{ color: category.color }} />
                      </div>
                      <span className="font-space font-semibold text-white">{category.name}</span>
                      <span className="text-xs text-white/40">{category.skills.length} skills</span>
                    </div>
                    {expandedSkill === category.name
                      ? <ChevronUp className="w-4 h-4 text-white/40" />
                      : <ChevronDown className="w-4 h-4 text-white/40" />}
                  </button>
                  <AnimatePresence>
                    {expandedSkill === category.name && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 space-y-4 border-t border-white/10 pt-4">
                          {category.skills.map((skill) => (
                            <SkillBar key={skill.name} skill={skill} color={category.color} />
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <Link href="/dashboard/skills">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 glass-card text-sm font-semibold text-primary border border-primary/30 hover:bg-primary/10 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  View Full 3D Skill Tree
                </motion.button>
              </Link>
            </motion.div>
          )}

          {/* Clubs */}
          {activeTab === "clubs" && (
            <motion.div
              key="clubs"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {clubs.map((club, i) => (
                <motion.div
                  key={club.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass-card p-5 relative overflow-hidden group cursor-pointer"
                >
                  <motion.div
                    animate={{ opacity: [0.05, 0.12, 0.05] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute inset-0 rounded-2xl"
                    style={{ background: `radial-gradient(circle at 100% 0%, ${club.color}, transparent 60%)` }}
                  />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                        style={{ background: `${club.color}20` }}
                      >
                        {club.icon}
                      </div>
                      <div>
                        <h3 className="font-space font-bold text-sm text-white">{club.name}</h3>
                        <span
                          className="text-xs px-2 py-0.5 rounded-full"
                          style={{ background: `${club.color}20`, color: club.color }}
                        >
                          {club.role}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-white/50">
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" /> {club.members} members
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Since {club.since}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Connections */}
          {activeTab === "connections" && (
            <motion.div
              key="connections"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
            >
              {connections.map((person, i) => (
                <motion.div
                  key={person.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -4, scale: 1.05 }}
                  className="glass-card p-4 text-center cursor-pointer group"
                >
                  <div
                    className="w-14 h-14 rounded-xl mx-auto mb-3 flex items-center justify-center font-bold text-sm text-white"
                    style={{ background: `linear-gradient(135deg, ${person.color}, ${person.color}88)` }}
                  >
                    {person.avatar}
                  </div>
                  <div className="text-xs font-semibold text-white group-hover:text-primary transition-colors">{person.name}</div>
                  <div className="text-[10px] text-white/40 mt-0.5">{person.school}</div>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: connections.length * 0.06 }}
                className="glass-card p-4 text-center cursor-pointer group flex flex-col items-center justify-center min-h-[120px]"
              >
                <div className="text-2xl mb-2">+336</div>
                <div className="text-xs text-white/50">More connections</div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
