"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ExternalLink, GitBranch, Heart, Eye, Star, X, Play } from "lucide-react";

const projects = [
  {
    title: "NeuralChat AI",
    author: "Aria Chen",
    avatar: "AC",
    category: "AI/ML",
    description: "Real-time AI chat assistant with emotional intelligence and multi-language support built at age 17.",
    tags: ["Python", "TensorFlow", "React", "NLP"],
    likes: 1240,
    views: 8900,
    stars: 342,
    color: "#4f8ef7",
    emoji: "🧠",
    badge: "🏆 Top Project",
  },
  {
    title: "GreenInvest Platform",
    author: "Priya Patel",
    avatar: "PP",
    category: "FinTech",
    description: "Sustainable investment platform with ESG scoring and real-time portfolio tracking for Gen-Z investors.",
    tags: ["Next.js", "Python", "PostgreSQL", "Charts"],
    likes: 892,
    views: 6200,
    stars: 218,
    color: "#10b981",
    emoji: "📈",
    badge: "🌟 Rising Star",
  },
  {
    title: "RoboArm v2.0",
    author: "Marcus Rivera",
    avatar: "MR",
    category: "Robotics",
    description: "6-DOF robotic arm with computer vision for precision picking — won 1st place at national competition.",
    tags: ["Arduino", "Python", "OpenCV", "CAD"],
    likes: 2103,
    views: 14500,
    stars: 567,
    color: "#8b5cf6",
    emoji: "🤖",
    badge: "🥇 Award Winner",
  },
  {
    title: "LearnPath AI",
    author: "Kai Tanaka",
    avatar: "KT",
    category: "EdTech",
    description: "Adaptive learning platform that creates personalized curricula using GPT-4 and student performance data.",
    tags: ["TypeScript", "GPT-4", "React", "Tailwind"],
    likes: 1560,
    views: 10200,
    stars: 423,
    color: "#f97316",
    emoji: "📚",
    badge: "🔥 Trending",
  },
  {
    title: "DesignForce UI",
    author: "Zoe Williams",
    avatar: "ZW",
    category: "Design",
    description: "Open-source design system with 200+ components built specifically for student developers and teams.",
    tags: ["Figma", "React", "Storybook", "CSS"],
    likes: 3200,
    views: 22000,
    stars: 890,
    color: "#ec4899",
    emoji: "🎨",
    badge: "⭐ Most Starred",
  },
  {
    title: "CryptoTracker Pro",
    author: "Ethan Park",
    avatar: "EP",
    category: "FinTech",
    description: "Real-time cryptocurrency portfolio manager with ML-powered price prediction algorithms.",
    tags: ["React", "Node.js", "ML", "WebSockets"],
    likes: 678,
    views: 4800,
    stars: 156,
    color: "#06b6d4",
    emoji: "💰",
    badge: "🚀 New Launch",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [liked, setLiked] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="glass-card p-5 cursor-pointer relative overflow-hidden group"
      style={{
        boxShadow: hovered ? `0 20px 60px ${project.color}25` : undefined,
        borderColor: hovered ? `${project.color}30` : undefined,
      }}
    >
      {/* Background glow */}
      <motion.div
        animate={{ opacity: hovered ? 0.1 : 0 }}
        className="absolute inset-0 rounded-2xl"
        style={{ background: `linear-gradient(135deg, ${project.color}, transparent)` }}
      />

      {/* Badge */}
      <div className="absolute top-4 right-4 text-xs px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-sm border border-white/10">
        {project.badge}
      </div>

      {/* Top */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
          style={{ background: `${project.color}20` }}
        >
          {project.emoji}
        </div>
        <div>
          <div
            className="text-xs font-semibold px-2 py-0.5 rounded-full inline-block mb-1"
            style={{ background: `${project.color}15`, color: project.color }}
          >
            {project.category}
          </div>
          <div className="flex items-center gap-1.5">
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
              style={{ background: project.color }}
            >
              {project.avatar}
            </div>
            <span className="text-xs text-white/60">{project.author}</span>
          </div>
        </div>
      </div>

      <h3 className="font-space font-bold text-base text-white mb-2">{project.title}</h3>
      <p className="text-xs text-white/55 leading-relaxed mb-4 line-clamp-2">{project.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tags.slice(0, 3).map(tag => (
          <span
            key={tag}
            className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/60"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between pt-3 border-t border-white/10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLiked(!liked)}
            className="flex items-center gap-1 text-xs text-white/50 hover:text-red-400 transition-colors"
          >
            <Heart className={`w-3.5 h-3.5 ${liked ? "fill-red-400 text-red-400" : ""}`} />
            {project.likes + (liked ? 1 : 0)}
          </button>
          <div className="flex items-center gap-1 text-xs text-white/50">
            <Eye className="w-3.5 h-3.5" />
            {(project.views / 1000).toFixed(1)}k
          </div>
          <div className="flex items-center gap-1 text-xs text-white/50">
            <Star className="w-3.5 h-3.5" />
            {project.stars}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center"
          >
            <GitBranch className="w-3.5 h-3.5 text-white/70" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: `${project.color}30` }}
          >
            <ExternalLink className="w-3.5 h-3.5" style={{ color: project.color }} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "AI/ML", "FinTech", "Robotics", "EdTech", "Design"];

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <span className="text-sm font-medium text-primary">180K+ Projects</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-space font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4"
          >
            Student{" "}
            <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            Discover extraordinary projects built by the next generation of innovators.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 justify-center flex-wrap mb-10">
          {filters.map((f) => (
            <motion.button
              key={f}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(f)}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                background: activeFilter === f ? "linear-gradient(135deg, #4f8ef7, #8b5cf6)" : "rgba(255,255,255,0.05)",
                color: activeFilter === f ? "white" : "rgba(255,255,255,0.6)",
                border: activeFilter === f ? "none" : "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {f}
            </motion.button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
