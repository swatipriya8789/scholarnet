"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Search, X, Briefcase, Star, Clock, MapPin, Globe,
  TrendingUp, Zap, Filter, Bookmark, ArrowRight, ExternalLink,
  ChevronRight, Award, DollarSign, Users, Calendar, Building
} from "lucide-react";

type Opportunity = {
  id: string;
  title: string;
  org: string;
  type: string;
  category: string;
  deadline: string;
  stipend: string | null;
  location: string;
  remote: boolean;
  tags: string[];
  color: string;
  emoji: string;
  featured: boolean;
  applicants: number;
  description: string;
  requirements: string[];
  daysLeft: number;
};

const opportunities: Opportunity[] = [
  {
    id: "1",
    title: "Google Summer of Code",
    org: "Google",
    type: "Internship",
    category: "Technology",
    deadline: "Mar 15, 2026",
    stipend: "$3,000 – $6,600",
    location: "Remote",
    remote: true,
    tags: ["Open Source", "Python", "ML", "GSoC"],
    color: "#4285f4",
    emoji: "🔍",
    featured: true,
    applicants: 18400,
    description: "Google Summer of Code is a global program focused on bringing more student developers into open source software development.",
    requirements: ["Open source contribution", "Coding skills", "Age 18+"],
    daysLeft: 12,
  },
  {
    id: "2",
    title: "MIT Young Innovators Grant",
    org: "MIT",
    type: "Grant",
    category: "Research",
    deadline: "Apr 1, 2026",
    stipend: "$10,000",
    location: "MIT, Cambridge",
    remote: false,
    tags: ["Research", "STEM", "Innovation"],
    color: "#8b5cf6",
    emoji: "🚀",
    featured: true,
    applicants: 3200,
    description: "MIT's Young Innovators Grant supports high-school students pursuing groundbreaking STEM research projects.",
    requirements: ["Grade 9-12", "Research proposal", "Recommendation letter"],
    daysLeft: 28,
  },
  {
    id: "3",
    title: "YC Student Fellowship",
    org: "Y Combinator",
    type: "Fellowship",
    category: "Entrepreneurship",
    deadline: "Apr 20, 2026",
    stipend: "$12,000",
    location: "San Francisco / Remote",
    remote: true,
    tags: ["Startup", "Entrepreneurship", "Funding"],
    color: "#f97316",
    emoji: "💡",
    featured: false,
    applicants: 7600,
    description: "YC Student Fellowship provides resources, mentorship, and funding to students building their first startup.",
    requirements: ["Enrolled student", "Working prototype", "Team of 2+"],
    daysLeft: 45,
  },
  {
    id: "4",
    title: "NASA Space Apps Challenge",
    org: "NASA",
    type: "Competition",
    category: "Science",
    deadline: "May 5, 2026",
    stipend: "Awards up to $50K",
    location: "Global",
    remote: true,
    tags: ["Space", "Hackathon", "Data Science", "Innovation"],
    color: "#06b6d4",
    emoji: "🛸",
    featured: false,
    applicants: 45000,
    description: "The world's largest hackathon — NASA Space Apps Challenge invites students to solve real space exploration problems.",
    requirements: ["Open to all ages", "Team or solo", "48-hour event"],
    daysLeft: 60,
  },
  {
    id: "5",
    title: "Goldman Sachs Student Insight",
    org: "Goldman Sachs",
    type: "Internship",
    category: "Finance",
    deadline: "Mar 28, 2026",
    stipend: "$4,500/month",
    location: "New York, NY",
    remote: false,
    tags: ["Finance", "Investment Banking", "Markets"],
    color: "#10b981",
    emoji: "📊",
    featured: false,
    applicants: 12300,
    description: "Goldman Sachs offers a 10-week internship for exceptional students interested in investment banking and financial markets.",
    requirements: ["College freshman/sophomore", "Finance interest", "GPA 3.5+"],
    daysLeft: 21,
  },
  {
    id: "6",
    title: "Microsoft AI Residency",
    org: "Microsoft",
    type: "Residency",
    category: "Technology",
    deadline: "Jun 1, 2026",
    stipend: "$120K/year",
    location: "Redmond, WA / Remote",
    remote: true,
    tags: ["AI", "Machine Learning", "Research", "Azure"],
    color: "#4f8ef7",
    emoji: "🤖",
    featured: true,
    applicants: 6800,
    description: "Microsoft AI Residency is a one-year program designed to give exceptional researchers the chance to work on cutting-edge AI.",
    requirements: ["CS/Math background", "Research experience", "Python/PyTorch"],
    daysLeft: 90,
  },
  {
    id: "7",
    title: "Congressional App Challenge",
    org: "US House of Representatives",
    type: "Competition",
    category: "Technology",
    deadline: "May 12, 2026",
    stipend: "Washington DC invitation",
    location: "USA (National)",
    remote: false,
    tags: ["App Development", "Civic Tech", "Awards"],
    color: "#ec4899",
    emoji: "🏛️",
    featured: false,
    applicants: 8900,
    description: "Create an app that improves your community and compete for national recognition and a trip to Washington D.C.",
    requirements: ["US student (Middle/HS)", "App submission", "Congressional district"],
    daysLeft: 67,
  },
  {
    id: "8",
    title: "Thiel Fellowship",
    org: "Thiel Foundation",
    type: "Fellowship",
    category: "Entrepreneurship",
    deadline: "Jun 15, 2026",
    stipend: "$100,000",
    location: "San Francisco, CA",
    remote: false,
    tags: ["Dropout", "Startup", "High-Impact", "Funding"],
    color: "#f97316",
    emoji: "🦄",
    featured: true,
    applicants: 2100,
    description: "The Thiel Fellowship pays $100K to young people to skip college and pursue their wildest startup dreams.",
    requirements: ["Under 23", "Skip/pause college", "Working on something big"],
    daysLeft: 104,
  },
];

const types = ["All", "Internship", "Grant", "Fellowship", "Competition", "Residency"];
const categories = ["All", "Technology", "Finance", "Research", "Science", "Entrepreneurship"];

function OpportunityCard({ opp, index }: { opp: Opportunity; index: number }) {
  const [bookmarked, setBookmarked] = useState(false);

  const urgency = opp.daysLeft <= 14 ? "urgent" : opp.daysLeft <= 30 ? "soon" : "normal";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="glass-card p-5 relative overflow-hidden group cursor-pointer"
      style={{ borderColor: opp.featured ? `${opp.color}20` : undefined }}
    >
      {opp.featured && (
        <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${opp.color}, ${opp.color}60)` }} />
      )}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 0% 100%, ${opp.color}10, transparent 60%)` }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: `${opp.color}20` }}>
              {opp.emoji}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: `${opp.color}20`, color: opp.color }}>
                  {opp.type}
                </span>
                {opp.featured && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 flex items-center gap-1">
                    <Star className="w-2.5 h-2.5" /> Featured
                  </span>
                )}
              </div>
              <div className="text-xs text-white/40 font-medium">{opp.org}</div>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => { e.stopPropagation(); setBookmarked(!bookmarked); }}
            className={`transition-colors ${bookmarked ? "text-primary" : "text-white/30 hover:text-white/60"}`}
          >
            <Bookmark className={`w-4 h-4 ${bookmarked ? "fill-current" : ""}`} />
          </motion.button>
        </div>

        <h3 className="font-space font-bold text-base text-white mb-2 group-hover:text-primary transition-colors leading-snug">{opp.title}</h3>
        <p className="text-xs text-white/60 leading-relaxed mb-4 line-clamp-2">{opp.description}</p>

        <div className="grid grid-cols-2 gap-2 mb-4">
          {opp.stipend && (
            <div className="flex items-center gap-1.5 text-xs text-white/60">
              <DollarSign className="w-3 h-3 text-green-400 flex-shrink-0" />
              <span className="truncate">{opp.stipend}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5 text-xs text-white/60">
            <MapPin className="w-3 h-3 flex-shrink-0" style={{ color: opp.color }} />
            <span className="truncate">{opp.remote ? "Remote" : opp.location}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <Clock className={`w-3 h-3 flex-shrink-0 ${urgency === "urgent" ? "text-red-400" : urgency === "soon" ? "text-yellow-400" : "text-white/40"}`} />
            <span className={urgency === "urgent" ? "text-red-400 font-semibold" : urgency === "soon" ? "text-yellow-400" : "text-white/60"}>
              {opp.daysLeft}d left
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-white/60">
            <Users className="w-3 h-3 flex-shrink-0" />
            <span>{opp.applicants.toLocaleString()} applicants</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {opp.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/50">{tag}</span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <span className="text-[10px] text-white/40">Deadline: {opp.deadline}</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
            style={{ background: `linear-gradient(135deg, ${opp.color}50, ${opp.color}30)`, border: `1px solid ${opp.color}40` }}
          >
            Apply Now <ArrowRight className="w-3 h-3" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function OpportunitiesPage() {
  const [search, setSearch] = useState("");
  const [activeType, setActiveType] = useState("All");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);
  const [showRemoteOnly, setShowRemoteOnly] = useState(false);

  const filtered = opportunities.filter((o) => {
    const matchType = activeType === "All" || o.type === activeType;
    const matchCat = activeCategory === "All" || o.category === activeCategory;
    const matchSearch = !search || o.title.toLowerCase().includes(search.toLowerCase()) || o.org.toLowerCase().includes(search.toLowerCase()) || o.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchRemote = !showRemoteOnly || o.remote;
    return matchType && matchCat && matchSearch && matchRemote;
  });

  const urgent = filtered.filter(o => o.daysLeft <= 14);
  const rest = filtered.filter(o => o.daysLeft > 14);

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
            <Briefcase className="w-7 h-7 text-accent" />
            Opportunities
          </h1>
          <p className="text-white/50 text-sm">Internships, grants, fellowships, and competitions for students</p>
        </div>
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setShowRemoteOnly(!showRemoteOnly)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              showRemoteOnly ? "bg-accent/20 text-accent border border-accent/30" : "glass border border-white/10 text-white/60"
            }`}
          >
            <Globe className="w-3.5 h-3.5" /> Remote Only
          </motion.button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Opportunities", value: opportunities.length.toString(), icon: Briefcase, color: "#4f8ef7" },
          { label: "Closing Soon", value: opportunities.filter(o => o.daysLeft <= 14).length.toString(), icon: Clock, color: "#f97316" },
          { label: "Total Stipend", value: "$500K+", icon: DollarSign, color: "#10b981" },
          { label: "Remote Available", value: opportunities.filter(o => o.remote).length.toString(), icon: Globe, color: "#8b5cf6" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-4 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-16 h-16 rounded-full blur-2xl opacity-15" style={{ background: stat.color }} />
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ background: `${stat.color}20` }}>
              <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
            </div>
            <div className="font-orbitron font-bold text-xl text-white">{stat.value}</div>
            <div className="text-xs text-white/50">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search opportunities, organizations, or keywords…"
            className="w-full pl-10 pr-4 py-3 glass border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent/50 transition-all"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeType === type ? "bg-accent text-white" : "glass border border-white/10 text-white/60 hover:text-white"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeCategory === cat ? "bg-primary/20 text-primary border border-primary/30" : "glass border border-white/10 text-white/60 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Urgent Section */}
      {urgent.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-4 h-4 text-red-400" />
            <h2 className="font-space font-semibold text-white text-sm">Closing in 14 Days</h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30">{urgent.length} urgent</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {urgent.map((opp, i) => <OpportunityCard key={opp.id} opp={opp} index={i} />)}
          </div>
        </div>
      )}

      {/* All Opportunities */}
      {rest.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h2 className="font-space font-semibold text-white text-sm">
              {urgent.length > 0 ? "More Opportunities" : "All Opportunities"}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rest.map((opp, i) => <OpportunityCard key={opp.id} opp={opp} index={i} />)}
          </div>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="font-space font-semibold text-white mb-2">No opportunities found</h3>
          <p className="text-white/50 text-sm">Try different filters or search terms</p>
        </div>
      )}
    </div>
  );
}
