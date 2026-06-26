"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import {
  TrendingUp, Users, Eye, Star, ArrowRight, Plus,
  Heart, MessageCircle, Share2, Bookmark, Trophy,
  Zap, Code, Globe, Flame, ChevronRight, Bell,
  Award, Target, Sparkles, Clock, MapPin, ExternalLink,
  BarChart3, BookOpen, Rocket
} from "lucide-react";

const quickStats = [
  { label: "Profile Views", value: "1,247", change: "+23%", icon: Eye, color: "#4f8ef7" },
  { label: "Connections", value: "342", change: "+12", icon: Users, color: "#8b5cf6" },
  { label: "Project Stars", value: "2.8K", change: "+156", icon: Star, color: "#f97316" },
  { label: "Skills Earned", value: "47", change: "+3 this week", icon: Zap, color: "#10b981" },
];

const feedItems = [
  {
    type: "achievement",
    user: { name: "Aria Rivera", avatar: "AR", school: "MIT Lab High", color: "#4f8ef7" },
    content: "Just earned the **Coding Master** badge! 🏆 Completed 500+ lines of production code.",
    badge: "Coding Master",
    badgeIcon: "🏆",
    time: "2h ago",
    likes: 84,
    comments: 12,
  },
  {
    type: "project",
    user: { name: "Marcus Chen", avatar: "MC", school: "Innovation Academy", color: "#8b5cf6" },
    content: "Shipped **NeuralChat v2.0** – now with real-time sentiment analysis and 12 languages! Try it out.",
    projectTitle: "NeuralChat AI v2.0",
    projectTags: ["Python", "TensorFlow", "React"],
    time: "5h ago",
    likes: 231,
    comments: 47,
    views: 1890,
  },
  {
    type: "connection",
    user: { name: "Priya Patel", avatar: "PP", school: "Stanford", color: "#06b6d4" },
    content: "Connected with **3 new students** from the FinTech Club in Singapore! 🌏 The ScholarNet global network is incredible.",
    time: "8h ago",
    likes: 56,
    comments: 8,
  },
  {
    type: "club",
    user: { name: "Kai Tanaka", avatar: "KT", school: "Future Stem School", color: "#f97316" },
    content: "Our **Robotics Club** just won 1st place at the National Engineering Championship! 🤖🥇 So proud of the team.",
    clubName: "Robotics Club",
    time: "1d ago",
    likes: 412,
    comments: 89,
  },
];

const suggestedConnections = [
  { name: "Luna Park", avatar: "LP", school: "Korea Science Academy", skills: ["AI", "Math"], color: "#ec4899", mutual: 14 },
  { name: "Aiden Walsh", avatar: "AW", school: "Oxford Young Scholars", skills: ["Finance", "Economics"], color: "#10b981", mutual: 8 },
  { name: "Sofia Martinez", avatar: "SM", school: "MIT Media Lab HS", skills: ["Design", "UX"], color: "#f97316", mutual: 22 },
];

const trendingProjects = [
  { title: "ClimateAI Predictor", author: "Emma L.", stars: 892, emoji: "🌍", color: "#10b981" },
  { title: "BlockchainVote", author: "Noah K.", stars: 634, emoji: "🗳️", color: "#4f8ef7" },
  { title: "EduSpace VR", author: "Chloe P.", stars: 521, emoji: "🥽", color: "#8b5cf6" },
];

const opportunities = [
  { title: "Google Summer of Code", type: "Internship", deadline: "Mar 15", color: "#4285f4", emoji: "🔍" },
  { title: "MIT Young Innovators", type: "Grant", deadline: "Apr 1", color: "#8b5cf6", emoji: "🚀" },
  { title: "YC Student Fellowship", type: "Fellowship", deadline: "Apr 20", color: "#f97316", emoji: "💡" },
];

function FeedCard({ item, index }: { item: typeof feedItems[0]; index: number }) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const typeColors: Record<string, string> = {
    achievement: "#f97316",
    project: "#4f8ef7",
    connection: "#10b981",
    club: "#8b5cf6",
  };
  const typeLabels: Record<string, string> = {
    achievement: "Achievement",
    project: "New Project",
    connection: "Connections",
    club: "Club Update",
  };

  const renderContent = (text: string) => {
    return text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
      i % 2 === 1 ? <strong key={i} className="text-white font-semibold">{part}</strong> : part
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="glass-card p-5 hover:border-white/20 transition-all duration-300"
    >
      {/* Type badge */}
      <div className="flex items-center justify-between mb-4">
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{ background: `${typeColors[item.type]}20`, color: typeColors[item.type] }}
        >
          {typeLabels[item.type]}
        </span>
        <span className="text-xs text-white/40 flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {item.time}
        </span>
      </div>

      {/* User info */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white flex-shrink-0"
          style={{ background: `linear-gradient(135deg, ${item.user.color}, ${item.user.color}88)` }}
        >
          {item.user.avatar}
        </div>
        <div>
          <div className="font-semibold text-sm text-white">{item.user.name}</div>
          <div className="text-xs text-white/50 flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {item.user.school}
          </div>
        </div>
      </div>

      {/* Content */}
      <p className="text-white/70 text-sm leading-relaxed mb-4">{renderContent(item.content)}</p>

      {/* Project card if applicable */}
      {item.type === "project" && item.projectTags && (
        <div
          className="rounded-xl p-4 mb-4 border"
          style={{ background: `${typeColors[item.type]}08`, borderColor: `${typeColors[item.type]}20` }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Code className="w-4 h-4" style={{ color: typeColors[item.type] }} />
            <span className="font-semibold text-sm text-white">{item.projectTitle}</span>
            <ExternalLink className="w-3.5 h-3.5 text-white/40 ml-auto" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {item.projectTags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: `${typeColors[item.type]}15`, color: typeColors[item.type] }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Badge if achievement */}
      {item.type === "achievement" && item.badgeIcon && (
        <div className="flex items-center gap-3 mb-4 p-3 rounded-xl bg-orange-500/10 border border-orange-500/20">
          <span className="text-2xl">{item.badgeIcon}</span>
          <div>
            <div className="text-sm font-semibold text-orange-400">{item.badge}</div>
            <div className="text-xs text-white/50">Badge Unlocked</div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-4 pt-3 border-t border-white/10">
        <button
          onClick={() => setLiked(!liked)}
          className={`flex items-center gap-1.5 text-xs transition-colors ${liked ? "text-red-400" : "text-white/50 hover:text-red-400"}`}
        >
          <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
          {item.likes + (liked ? 1 : 0)}
        </button>
        <button className="flex items-center gap-1.5 text-xs text-white/50 hover:text-primary transition-colors">
          <MessageCircle className="w-4 h-4" />
          {item.comments}
        </button>
        {item.type === "project" && (
          <button className="flex items-center gap-1.5 text-xs text-white/50 hover:text-accent transition-colors">
            <Eye className="w-4 h-4" />
            {item.views?.toLocaleString()}
          </button>
        )}
        <div className="ml-auto flex items-center gap-3">
          <button
            onClick={() => setBookmarked(!bookmarked)}
            className={`text-xs transition-colors ${bookmarked ? "text-primary" : "text-white/50 hover:text-primary"}`}
          >
            <Bookmark className={`w-4 h-4 ${bookmarked ? "fill-current" : ""}`} />
          </button>
          <button className="text-xs text-white/50 hover:text-white transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("for-you");

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-space font-bold text-2xl md:text-3xl text-white">
              Good morning, <span className="gradient-text">Aria</span> 👋
            </h1>
            <p className="text-white/50 text-sm mt-1">You have 3 new connection requests and 2 project updates.</p>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-10 h-10 glass rounded-xl border border-white/10 flex items-center justify-center text-white/70 hover:text-white"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[10px] font-bold flex items-center justify-center">5</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary rounded-xl text-white text-sm font-semibold shadow-glow"
            >
              <Plus className="w-4 h-4" />
              Share Update
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
        {quickStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            whileHover={{ y: -2, scale: 1.02 }}
            className="glass-card p-4 relative overflow-hidden cursor-pointer"
          >
            <div
              className="absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl opacity-20"
              style={{ background: stat.color }}
            />
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: `${stat.color}20` }}
              >
                <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
              </div>
              <span className="text-xs font-semibold text-green-400">{stat.change}</span>
            </div>
            <div className="font-orbitron font-bold text-xl md:text-2xl text-white">{stat.value}</div>
            <div className="text-xs text-white/50 mt-0.5">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
        {/* Left: Feed */}
        <div className="space-y-4">
          {/* Post composer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-sm text-white flex-shrink-0">
                AR
              </div>
              <button className="flex-1 text-left px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/40 text-sm hover:bg-white/10 hover:text-white/60 transition-all">
                Share a project, achievement, or update…
              </button>
            </div>
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10">
              {[
                { icon: Code, label: "Project", color: "#4f8ef7" },
                { icon: Trophy, label: "Achievement", color: "#f97316" },
                { icon: BookOpen, label: "Article", color: "#8b5cf6" },
                { icon: Rocket, label: "Event", color: "#10b981" },
              ].map((item) => (
                <button
                  key={item.label}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:bg-white/10"
                  style={{ color: item.color }}
                >
                  <item.icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Feed tabs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="flex items-center gap-1 p-1 glass-card rounded-xl"
          >
            {["for-you", "following", "trending"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === tab
                    ? "bg-primary text-white shadow-glow"
                    : "text-white/50 hover:text-white"
                }`}
              >
                {tab === "for-you" ? "For You" : tab === "following" ? "Following" : "Trending"}
              </button>
            ))}
          </motion.div>

          {/* Feed */}
          <div className="space-y-4">
            {feedItems.map((item, i) => (
              <FeedCard key={i} item={item} index={i} />
            ))}
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Profile completion card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-5"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-white">
                AR
              </div>
              <div>
                <div className="font-semibold text-white text-sm">Aria Rivera</div>
                <div className="text-xs text-white/50">MIT Lab High · Age 17</div>
              </div>
            </div>
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-white/60">Profile strength</span>
                <span className="text-primary font-semibold">78%</span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "78%" }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                />
              </div>
            </div>
            <div className="space-y-2">
              {[
                { task: "Add a project video", done: false },
                { task: "Connect with 5 more students", done: false },
                { task: "Upload profile photo", done: true },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${item.done ? "bg-green-500 border-green-500" : "border-white/30"}`}>
                    {item.done && <span className="text-white text-[10px]">✓</span>}
                  </div>
                  <span className={item.done ? "text-white/30 line-through" : "text-white/60"}>{item.task}</span>
                </div>
              ))}
            </div>
            <Link href="/profile">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-4 py-2 rounded-xl text-xs font-semibold text-primary border border-primary/30 hover:bg-primary/10 transition-all"
              >
                View My Profile →
              </motion.button>
            </Link>
          </motion.div>

          {/* Suggested connections */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 }}
            className="glass-card p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-space font-semibold text-sm text-white">People You May Know</h3>
              <button className="text-xs text-primary hover:text-primary/80">See all</button>
            </div>
            <div className="space-y-4">
              {suggestedConnections.map((person, i) => (
                <motion.div
                  key={person.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs text-white flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${person.color}, ${person.color}88)` }}
                  >
                    {person.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white truncate">{person.name}</div>
                    <div className="text-xs text-white/50 truncate">{person.school}</div>
                    <div className="text-xs text-white/40">{person.mutual} mutual connections</div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all"
                    style={{ borderColor: `${person.color}50`, color: person.color }}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Trending Projects */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-space font-semibold text-sm text-white flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-400" />
                Trending Projects
              </h3>
            </div>
            <div className="space-y-3">
              {trendingProjects.map((proj, i) => (
                <motion.div
                  key={proj.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 + i * 0.05 }}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                    style={{ background: `${proj.color}20` }}
                  >
                    {proj.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white group-hover:text-primary transition-colors truncate">{proj.title}</div>
                    <div className="text-xs text-white/50">{proj.author}</div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-white/40 flex-shrink-0">
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    {proj.stars}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Opportunities */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45 }}
            className="glass-card p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-space font-semibold text-sm text-white flex items-center gap-2">
                <Target className="w-4 h-4 text-accent" />
                Opportunities
              </h3>
              <Link href="/dashboard/opportunities">
                <button className="text-xs text-primary hover:text-primary/80">See all</button>
              </Link>
            </div>
            <div className="space-y-3">
              {opportunities.map((opp, i) => (
                <motion.div
                  key={opp.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + i * 0.05 }}
                  className="flex items-center gap-3 p-3 rounded-xl border border-white/5 hover:border-white/20 cursor-pointer transition-all group"
                  style={{ background: `${opp.color}06` }}
                >
                  <span className="text-xl">{opp.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-white group-hover:text-primary transition-colors truncate">{opp.title}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span
                        className="text-[10px] px-1.5 py-0.5 rounded-full"
                        style={{ background: `${opp.color}20`, color: opp.color }}
                      >
                        {opp.type}
                      </span>
                      <span className="text-[10px] text-white/40">Due {opp.deadline}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/30 flex-shrink-0" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skill Progress */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-space font-semibold text-sm text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-secondary" />
                Skill Progress
              </h3>
              <Link href="/dashboard/skills">
                <button className="text-xs text-primary hover:text-primary/80">View Tree</button>
              </Link>
            </div>
            <div className="space-y-3">
              {[
                { name: "Python", level: 85, color: "#4f8ef7" },
                { name: "Machine Learning", level: 72, color: "#8b5cf6" },
                { name: "React", level: 91, color: "#06b6d4" },
                { name: "Data Science", level: 68, color: "#f97316" },
              ].map((skill, i) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-white/70">{skill.name}</span>
                    <span className="font-semibold" style={{ color: skill.color }}>{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }}
                      className="h-full rounded-full"
                      style={{ background: skill.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
