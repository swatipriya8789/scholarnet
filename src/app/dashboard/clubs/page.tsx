"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Search, X, Users, Plus, Globe, Star, Zap, Crown,
  BookOpen, TrendingUp, Calendar, ChevronRight, Check,
  Filter, ArrowRight, MessageSquare, Bell
} from "lucide-react";

const myClubs = [
  {
    name: "AI Research Club",
    icon: "🤖",
    color: "#4f8ef7",
    members: 2400,
    role: "Co-Founder",
    newPosts: 3,
    nextEvent: "Research Showcase – Jun 30",
    category: "Technology",
    description: "Pushing the boundaries of artificial intelligence research with students worldwide.",
  },
  {
    name: "FinTech Society",
    icon: "📈",
    color: "#10b981",
    members: 18000,
    role: "Member",
    newPosts: 0,
    nextEvent: "Trading Sim – Jul 5",
    category: "Finance",
    description: "Connecting student fintech innovators, builders, and future investors.",
  },
  {
    name: "Open Source Collective",
    icon: "💻",
    color: "#8b5cf6",
    members: 34000,
    role: "Contributor",
    newPosts: 7,
    nextEvent: "Hackathon – Jul 12",
    category: "Technology",
    description: "Building the future of open source software, one PR at a time.",
  },
];

const discoverClubs = [
  {
    name: "Robotics League",
    icon: "🦾",
    color: "#f97316",
    members: 12000,
    trending: true,
    category: "Engineering",
    description: "Build, compete, innovate. National and international robotics competitions.",
    tags: ["Arduino", "CAD", "Competitions"],
  },
  {
    name: "Debate Masters",
    icon: "🎤",
    color: "#ec4899",
    members: 9000,
    trending: false,
    category: "Communication",
    description: "Sharpen your rhetoric and critical thinking with global debate competitions.",
    tags: ["Public Speaking", "Research", "MUN"],
  },
  {
    name: "Science Explorers",
    icon: "🔬",
    color: "#06b6d4",
    members: 21000,
    trending: true,
    category: "Science",
    description: "Real experiments, research papers, and science fair domination.",
    tags: ["Biology", "Chemistry", "Research"],
  },
  {
    name: "Blockchain Builders",
    icon: "⛓️",
    color: "#8b5cf6",
    members: 6500,
    trending: true,
    category: "Technology",
    description: "Learn, build, and deploy on the decentralized web.",
    tags: ["Solidity", "Web3", "DeFi"],
  },
  {
    name: "Design Studio",
    icon: "🎨",
    color: "#f97316",
    members: 15000,
    trending: false,
    category: "Design",
    description: "UI/UX, branding, motion graphics – create beautiful digital experiences.",
    tags: ["Figma", "UI/UX", "Branding"],
  },
  {
    name: "Climate Action",
    icon: "🌍",
    color: "#10b981",
    members: 28000,
    trending: true,
    category: "Environment",
    description: "Student-led climate research, policy advocacy, and sustainability projects.",
    tags: ["Research", "Policy", "Sustainability"],
  },
  {
    name: "Startup Founders",
    icon: "🚀",
    color: "#4f8ef7",
    members: 11000,
    trending: false,
    category: "Entrepreneurship",
    description: "From idea to MVP. Build your first company while still in school.",
    tags: ["Startup", "Pitch", "Funding"],
  },
  {
    name: "Music & Tech",
    icon: "🎵",
    color: "#ec4899",
    members: 8500,
    trending: false,
    category: "Arts",
    description: "Where music composition meets AI, software, and production technology.",
    tags: ["DAW", "AI Music", "Composition"],
  },
];

const categories = ["All", "Technology", "Finance", "Engineering", "Science", "Design", "Arts", "Environment", "Entrepreneurship"];

function ClubCard({ club, joined = false }: { club: typeof discoverClubs[0]; joined?: boolean }) {
  const [isJoined, setIsJoined] = useState(joined);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="glass-card p-5 relative overflow-hidden group cursor-pointer"
    >
      {club.trending && (
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-500/20 text-orange-400 border border-orange-500/30 flex items-center gap-1">
          <TrendingUp className="w-2.5 h-2.5" /> Trending
        </div>
      )}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 100%, ${club.color}12, transparent 70%)` }}
      />

      <div className="relative z-10">
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3 + Math.random() * 2, repeat: Infinity }}
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4"
          style={{ background: `${club.color}20`, boxShadow: `0 0 20px ${club.color}20` }}
        >
          {club.icon}
        </motion.div>

        <div className="mb-1">
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: `${club.color}15`, color: club.color }}>
            {club.category}
          </span>
        </div>

        <h3 className="font-space font-bold text-base text-white mt-2 mb-1 group-hover:text-primary transition-colors">{club.name}</h3>
        <p className="text-xs text-white/60 leading-relaxed mb-3 line-clamp-2">{club.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {club.tags.map((tag) => (
            <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/50">{tag}</span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <span className="text-xs text-white/50 flex items-center gap-1">
            <Users className="w-3 h-3" />
            {club.members.toLocaleString()} members
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => { e.stopPropagation(); setIsJoined(!isJoined); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              isJoined
                ? "bg-white/10 text-white/60 border border-white/10"
                : "text-white"
            }`}
            style={!isJoined ? { background: `linear-gradient(135deg, ${club.color}40, ${club.color}20)`, border: `1px solid ${club.color}40`, color: club.color } : {}}
          >
            {isJoined ? <><Check className="w-3 h-3" /> Joined</> : <><Plus className="w-3 h-3" /> Join</>}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ClubsPage() {
  const [activeTab, setActiveTab] = useState<"my-clubs" | "discover">("my-clubs");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedClub, setExpandedClub] = useState<string | null>(null);

  const filtered = discoverClubs.filter((c) => {
    const matchCat = activeCategory === "All" || c.category === activeCategory;
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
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
          <h1 className="font-space font-bold text-2xl md:text-3xl text-white flex items-center gap-3 mb-1">
            <BookOpen className="w-7 h-7 text-secondary" />
            Clubs
          </h1>
          <p className="text-white/50 text-sm">12,000+ clubs from 180+ countries</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-secondary to-primary rounded-xl text-white text-sm font-semibold shadow-glow-purple"
        >
          <Plus className="w-4 h-4" /> Create Club
        </motion.button>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 glass-card rounded-xl mb-6 w-fit">
        {[
          { id: "my-clubs", label: "My Clubs", count: myClubs.length },
          { id: "discover", label: "Discover", count: null },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === tab.id ? "bg-secondary text-white shadow-glow-purple" : "text-white/50 hover:text-white"
            }`}
          >
            {tab.label}
            {tab.count !== null && (
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === tab.id ? "bg-white/20" : "bg-white/10"}`}>{tab.count}</span>
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* My Clubs */}
        {activeTab === "my-clubs" && (
          <motion.div key="my" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
            <div className="space-y-4 mb-8">
              {myClubs.map((club, i) => (
                <motion.div
                  key={club.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => setExpandedClub(expandedClub === club.name ? null : club.name)}
                  className="glass-card p-5 cursor-pointer hover:border-white/20 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 3 + i * 0.5, repeat: Infinity }}
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ background: `${club.color}20`, boxShadow: `0 0 20px ${club.color}20` }}
                    >
                      {club.icon}
                    </motion.div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-space font-bold text-base text-white">{club.name}</h3>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: `${club.color}20`, color: club.color }}>
                          {club.role === "Co-Founder" && <Crown className="w-2.5 h-2.5 inline mr-0.5" />}{club.role}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-white/50">
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" />{club.members.toLocaleString()}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{club.nextEvent}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0">
                      {club.newPosts > 0 && (
                        <div className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                          {club.newPosts}
                        </div>
                      )}
                      <ChevronRight className={`w-4 h-4 text-white/40 transition-transform ${expandedClub === club.name ? "rotate-90" : ""}`} />
                    </div>
                  </div>

                  <AnimatePresence>
                    {expandedClub === club.name && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-white/10">
                          <p className="text-sm text-white/60 mb-4">{club.description}</p>
                          <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white" style={{ background: `${club.color}30`, border: `1px solid ${club.color}40` }}>
                              <MessageSquare className="w-3.5 h-3.5" /> Open Feed
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold glass border border-white/10 text-white/60 hover:text-white">
                              <Users className="w-3.5 h-3.5" /> Members
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold glass border border-white/10 text-white/60 hover:text-white">
                              <Bell className="w-3.5 h-3.5" /> Notifications
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>

            {/* Suggested based on my clubs */}
            <div className="mb-4">
              <h2 className="font-space font-semibold text-white mb-1">Suggested for You</h2>
              <p className="text-xs text-white/50">Based on your clubs and skills</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {discoverClubs.slice(0, 3).map((club, i) => (
                <motion.div key={club.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}>
                  <ClubCard club={club} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Discover */}
        {activeTab === "discover" && (
          <motion.div key="discover" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search clubs by name or interest…"
                  className="w-full pl-10 pr-4 py-3 glass border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-secondary/50 transition-all"
                />
                {search && (
                  <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    activeCategory === cat ? "bg-secondary text-white" : "glass border border-white/10 text-white/60 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Trending highlight */}
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-white/70 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-orange-400" />
                Trending This Week
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((club, i) => (
                <motion.div key={club.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}>
                  <ClubCard club={club} />
                </motion.div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="font-space font-semibold text-white mb-2">No clubs found</h3>
                <p className="text-white/50 text-sm">Try different keywords or categories</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
