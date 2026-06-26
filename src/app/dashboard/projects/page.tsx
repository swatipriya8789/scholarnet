"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Plus, Search, Filter, Star, Eye, Heart, ExternalLink,
  GitBranch, Code, Cpu, BarChart3, Palette, Globe, Zap,
  TrendingUp, Clock, X
} from "lucide-react";

const allProjects = [
  {
    title: "NeuralChat AI",
    author: "Aria Rivera",
    avatar: "AR",
    category: "AI/ML",
    desc: "Real-time AI chat assistant with emotional intelligence and multi-language support.",
    tags: ["Python", "TensorFlow", "React", "NLP"],
    stars: 342, views: 8900, likes: 1240,
    color: "#4f8ef7", emoji: "🧠", featured: true, year: "2025",
  },
  {
    title: "GreenInvest Platform",
    author: "Priya Patel",
    avatar: "PP",
    category: "FinTech",
    desc: "Sustainable investment platform with ESG scoring for Gen-Z investors.",
    tags: ["Next.js", "Python", "PostgreSQL"],
    stars: 187, views: 6200, likes: 892,
    color: "#10b981", emoji: "📈", featured: false, year: "2025",
  },
  {
    title: "EduSpace VR",
    author: "Chloe Park",
    avatar: "CP",
    category: "EdTech",
    desc: "Immersive VR learning experiences with adaptive AI curriculum.",
    tags: ["Unity", "C#", "WebXR", "AI"],
    stars: 521, views: 11400, likes: 2180,
    color: "#8b5cf6", emoji: "🥽", featured: true, year: "2025",
  },
  {
    title: "ClimateAI Predictor",
    author: "Emma Liu",
    avatar: "EL",
    category: "AI/ML",
    desc: "ML model predicting climate patterns with 94% accuracy using satellite data.",
    tags: ["Python", "ML", "Data Science"],
    stars: 892, views: 15300, likes: 3400,
    color: "#10b981", emoji: "🌍", featured: false, year: "2024",
  },
  {
    title: "BlockchainVote",
    author: "Noah Kim",
    avatar: "NK",
    category: "Blockchain",
    desc: "Secure, transparent voting system for school elections on the blockchain.",
    tags: ["Solidity", "Ethereum", "React"],
    stars: 634, views: 9800, likes: 1870,
    color: "#f97316", emoji: "🗳️", featured: false, year: "2024",
  },
  {
    title: "HealthBot AI",
    author: "Sofia M.",
    avatar: "SM",
    category: "Healthcare",
    desc: "AI-powered symptom checker with personalized health recommendations.",
    tags: ["Python", "ML", "FastAPI", "Vue.js"],
    stars: 278, views: 5400, likes: 988,
    color: "#ec4899", emoji: "🏥", featured: false, year: "2024",
  },
];

const categories = ["All", "AI/ML", "FinTech", "EdTech", "Blockchain", "Healthcare", "Design"];

function ProjectCard({ project, index }: { project: typeof allProjects[0]; index: number }) {
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass-card p-5 relative overflow-hidden group cursor-pointer"
    >
      {project.featured && (
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
          ⭐ Featured
        </div>
      )}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 0% 0%, ${project.color}15, transparent 60%)` }}
      />
      <div className="relative z-10">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
          style={{ background: `${project.color}20` }}
        >
          {project.emoji}
        </div>
        <div className="flex items-center gap-2 mb-2">
          <span
            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
            style={{ background: `${project.color}20`, color: project.color }}
          >
            {project.category}
          </span>
          <span className="text-[10px] text-white/40">{project.year}</span>
        </div>
        <h3 className="font-space font-bold text-base text-white mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-white/60 text-xs leading-relaxed mb-4 line-clamp-2">{project.desc}</p>
        <div className="flex items-center gap-2 mb-4">
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${project.color}, ${project.color}80)` }}
          >
            {project.avatar}
          </div>
          <span className="text-xs text-white/50">{project.author}</span>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2 py-0.5 rounded-full"
              style={{ background: `${project.color}12`, color: project.color }}
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <div className="flex items-center gap-3 text-xs text-white/50">
            <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-400" /> {project.stars}</span>
            <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {project.views.toLocaleString()}</span>
            <button
              onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}
              className={`flex items-center gap-1 transition-colors ${liked ? "text-red-400" : "hover:text-red-400"}`}
            >
              <Heart className={`w-3 h-3 ${liked ? "fill-current" : ""}`} />
              {project.likes + (liked ? 1 : 0)}
            </button>
          </div>
          <div className="flex gap-2">
            <button className="text-white/40 hover:text-white transition-colors"><GitBranch className="w-4 h-4" /></button>
            <button className="text-white/40 hover:text-white transition-colors"><ExternalLink className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("trending");

  const filtered = allProjects.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="font-space font-bold text-2xl md:text-3xl text-white">Projects</h1>
          <p className="text-white/50 text-sm mt-1">{allProjects.length} projects in the community</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-secondary rounded-xl text-white text-sm font-semibold shadow-glow"
        >
          <Plus className="w-4 h-4" /> Add Project
        </motion.button>
      </motion.div>

      {/* Search + Filter */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-3 mb-6"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or technologies…"
            className="w-full pl-10 pr-4 py-3 glass border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-3 glass border border-white/10 rounded-xl text-sm text-white/70 focus:outline-none focus:border-primary/50 bg-transparent"
        >
          <option value="trending" className="bg-[#0d0d2b]">Trending</option>
          <option value="newest" className="bg-[#0d0d2b]">Newest</option>
          <option value="most-starred" className="bg-[#0d0d2b]">Most Starred</option>
        </select>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeCategory === cat
                ? "bg-primary text-white shadow-glow"
                : "glass border border-white/10 text-white/60 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="font-space font-semibold text-white mb-2">No projects found</h3>
          <p className="text-white/50 text-sm">Try different keywords or categories</p>
        </motion.div>
      )}
    </div>
  );
}
