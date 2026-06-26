"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Search, X, Users, UserPlus, UserCheck, Globe, MapPin,
  School, ChevronRight, Filter, Sparkles, Star, Zap,
  MessageSquare, MoreHorizontal, Check, Clock
} from "lucide-react";

const pendingRequests = [
  { name: "Luna Park", avatar: "LP", school: "Korea Science Academy", skills: ["AI", "Math", "Physics"], color: "#ec4899", mutual: 14, time: "2h ago" },
  { name: "Aiden Walsh", avatar: "AW", school: "Oxford Young Scholars", skills: ["Finance", "Economics", "Python"], color: "#10b981", mutual: 8, time: "5h ago" },
  { name: "Sofia Martinez", avatar: "SM", school: "MIT Media Lab HS", skills: ["Design", "UX", "Figma"], color: "#f97316", mutual: 22, time: "1d ago" },
];

const suggestions = [
  { name: "Noah Kim", avatar: "NK", school: "Caltech High", skills: ["Blockchain", "Solidity", "Web3"], color: "#8b5cf6", mutual: 18, country: "🇺🇸", rank: "Top 5%" },
  { name: "Emma Liu", avatar: "EL", school: "Tsinghua HS", skills: ["Data Science", "Python", "ML"], color: "#4f8ef7", mutual: 11, country: "🇨🇳", rank: "Rising Star" },
  { name: "James Obi", avatar: "JO", school: "Lagos STEM Academy", skills: ["Robotics", "Arduino", "CAD"], color: "#f97316", mutual: 6, country: "🇳🇬", rank: null },
  { name: "Chloe Park", avatar: "CP", school: "KAIST Prep", skills: ["VR/AR", "Unity", "C#"], color: "#10b981", mutual: 29, country: "🇰🇷", rank: "Top 10%" },
  { name: "Alex Chen", avatar: "AC", school: "HK Science Sch.", skills: ["FinTech", "React", "Node.js"], color: "#06b6d4", mutual: 7, country: "🇭🇰", rank: null },
  { name: "Layla Hassan", avatar: "LH", school: "Dubai Future Sch.", skills: ["AI Ethics", "Policy", "Research"], color: "#ec4899", mutual: 15, country: "🇦🇪", rank: "Pioneer" },
  { name: "Marcus Webb", avatar: "MW", school: "MIT HS Program", skills: ["Biotech", "Chemistry", "Lab"], color: "#8b5cf6", mutual: 9, country: "🇺🇸", rank: null },
  { name: "Priya Singh", avatar: "PS", school: "IIT Prep Delhi", skills: ["Algorithms", "C++", "Competitive"], color: "#4f8ef7", mutual: 21, country: "🇮🇳", rank: "Top 1%" },
];

const myConnections = [
  { name: "Priya Patel", avatar: "PP", school: "Stanford", skills: ["FinTech", "Data"], color: "#06b6d4", online: true, mutual: 34 },
  { name: "Marcus Chen", avatar: "MC", school: "Innovation Acad.", skills: ["Robotics", "AI"], color: "#8b5cf6", online: false, mutual: 28 },
  { name: "Kai Tanaka", avatar: "KT", school: "Future STEM", skills: ["Game Dev", "Unity"], color: "#f97316", online: true, mutual: 19 },
  { name: "Zoe Williams", avatar: "ZW", school: "Creative Tech", skills: ["UX Design", "Figma"], color: "#ec4899", online: false, mutual: 31 },
  { name: "Ethan Park", avatar: "EP", school: "STEM Institute", skills: ["Web Dev", "React"], color: "#10b981", online: true, mutual: 22 },
  { name: "Luna Park", avatar: "LP", school: "Korea Science", skills: ["AI", "Math"], color: "#4f8ef7", online: true, mutual: 14 },
  { name: "Jake Morrison", avatar: "JM", school: "Global HS", skills: ["Entrepreneurship"], color: "#f97316", online: false, mutual: 8 },
  { name: "Aisha Osei", avatar: "AO", school: "Accra Sci. Sch.", skills: ["Biology", "Research"], color: "#10b981", online: false, mutual: 5 },
];

const filters = ["All", "Online", "New (This Week)", "Same School", "Shared Skills"];

function ConnectionCard({ person, connected = false, onConnect }: {
  person: typeof suggestions[0] & { online?: boolean; mutual?: number };
  connected?: boolean;
  onConnect?: () => void;
}) {
  const [state, setState] = useState<"idle" | "pending" | "connected">(connected ? "connected" : "idle");

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      className="glass-card p-5 relative overflow-hidden group cursor-pointer"
    >
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 0% 0%, ${person.color}10, transparent 60%)` }}
      />
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="relative">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-white text-base"
              style={{ background: `linear-gradient(135deg, ${person.color}, ${person.color}80)` }}
            >
              {person.avatar}
            </div>
            {(person as any).online && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-[#060612]" />
            )}
          </div>
          <button className="text-white/30 hover:text-white/60 transition-colors">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        <h3 className="font-space font-bold text-sm text-white mb-0.5">{person.name}</h3>
        <p className="text-xs text-white/50 flex items-center gap-1 mb-3">
          <School className="w-3 h-3 flex-shrink-0" />
          {person.school}
        </p>

        {(person as any).rank && (
          <div
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold mb-3"
            style={{ background: `${person.color}20`, color: person.color, border: `1px solid ${person.color}30` }}
          >
            <Star className="w-2.5 h-2.5" />
            {(person as any).rank}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5 mb-4">
          {person.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="text-[10px] px-2 py-0.5 rounded-full"
              style={{ background: `${person.color}12`, color: person.color }}
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <span className="text-[10px] text-white/40 flex items-center gap-1">
            <Users className="w-3 h-3" />
            {person.mutual} mutual
          </span>
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                setState(state === "idle" ? "pending" : "idle");
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                state === "connected"
                  ? "bg-white/10 text-white/50"
                  : state === "pending"
                  ? "bg-white/5 text-white/50 border border-white/10"
                  : "text-white border border-primary/40 hover:bg-primary/10"
              }`}
              style={state === "idle" ? { color: person.color, borderColor: `${person.color}40` } : {}}
            >
              {state === "connected" ? (
                <><Check className="w-3 h-3" /> Connected</>
              ) : state === "pending" ? (
                <><Clock className="w-3 h-3" /> Pending</>
              ) : (
                <><UserPlus className="w-3 h-3" /> Connect</>
              )}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-7 h-7 glass rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ConnectionsPage() {
  const [activeTab, setActiveTab] = useState<"discover" | "connections" | "requests">("discover");
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const tabs = [
    { id: "discover", label: "Discover", icon: Sparkles, count: null },
    { id: "connections", label: "My Network", icon: Users, count: myConnections.length },
    { id: "requests", label: "Requests", icon: UserPlus, count: pendingRequests.length },
  ] as const;

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-space font-bold text-2xl md:text-3xl text-white flex items-center gap-3 mb-1">
          <Users className="w-7 h-7 text-primary" />
          Connections
        </h1>
        <p className="text-white/50 text-sm">Grow your global student network</p>
      </motion.div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Connections", value: "342", icon: UserCheck, color: "#4f8ef7" },
          { label: "Countries", value: "28", icon: Globe, color: "#8b5cf6" },
          { label: "Pending", value: pendingRequests.length.toString(), icon: Clock, color: "#f97316" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.06 }}
            className="glass-card p-4 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-16 h-16 rounded-full blur-2xl opacity-20" style={{ background: stat.color }} />
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ background: `${stat.color}20` }}>
              <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
            </div>
            <div className="font-orbitron font-bold text-xl text-white">{stat.value}</div>
            <div className="text-xs text-white/50">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex gap-1 p-1 glass-card rounded-xl mb-6 w-fit"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === tab.id
                ? "bg-primary text-white shadow-glow"
                : "text-white/50 hover:text-white"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
            {tab.count !== null && (
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === tab.id ? "bg-white/20" : "bg-white/10"}`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </motion.div>

      <AnimatePresence mode="wait">
        {/* Discover Tab */}
        {activeTab === "discover" && (
          <motion.div
            key="discover"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
          >
            {/* Search + filter */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search students by name, skill, or school…"
                  className="w-full pl-10 pr-4 py-3 glass border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-all"
                />
                {search && (
                  <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button className="flex items-center gap-2 px-4 py-3 glass border border-white/10 rounded-xl text-sm text-white/70 hover:text-white transition-all">
                <Filter className="w-4 h-4" />
                Filter
              </button>
            </div>

            {/* Filter pills */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    activeFilter === f
                      ? "bg-primary text-white"
                      : "glass border border-white/10 text-white/60 hover:text-white"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="mb-4">
              <h2 className="text-sm font-semibold text-white/70 flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                Recommended for You
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {suggestions
                .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.skills.some(s => s.toLowerCase().includes(search.toLowerCase())))
                .map((person, i) => (
                  <motion.div key={person.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}>
                    <ConnectionCard person={person} />
                  </motion.div>
                ))
              }
            </div>
          </motion.div>
        )}

        {/* My Connections Tab */}
        {activeTab === "connections" && (
          <motion.div
            key="connections"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
          >
            <div className="relative flex-1 mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                placeholder="Search your connections…"
                className="w-full pl-10 pr-4 py-3 glass border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-all"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {myConnections.map((person, i) => (
                <motion.div
                  key={person.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -3 }}
                  className="glass-card p-5 relative overflow-hidden group cursor-pointer"
                >
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `radial-gradient(circle at 0% 0%, ${person.color}10, transparent 60%)` }}
                  />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className="relative">
                        <div
                          className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-white text-base"
                          style={{ background: `linear-gradient(135deg, ${person.color}, ${person.color}80)` }}
                        >
                          {person.avatar}
                        </div>
                        {person.online && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-[#060612]" />
                        )}
                      </div>
                      <button className="text-white/30 hover:text-white/60">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                    <h3 className="font-space font-bold text-sm text-white mb-0.5">{person.name}</h3>
                    <p className="text-xs text-white/50 flex items-center gap-1 mb-3">
                      <School className="w-3 h-3" /> {person.school}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {person.skills.map((s) => (
                        <span key={s} className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: `${person.color}12`, color: person.color }}>{s}</span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <span className="text-[10px] text-white/40">{person.mutual} mutual</span>
                      <div className="flex gap-2">
                        <motion.button whileHover={{ scale: 1.05 }} className="w-8 h-8 glass rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors">
                          <MessageSquare className="w-3.5 h-3.5" />
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.05 }} className="w-8 h-8 glass rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors">
                          <ChevronRight className="w-3.5 h-3.5" />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Requests Tab */}
        {activeTab === "requests" && (
          <motion.div
            key="requests"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="max-w-2xl space-y-4"
          >
            {pendingRequests.length === 0 ? (
              <div className="text-center py-20 glass-card">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="font-space font-semibold text-white mb-2">All caught up!</h3>
                <p className="text-white/50 text-sm">No pending connection requests.</p>
              </div>
            ) : (
              pendingRequests.map((req, i) => (
                <motion.div
                  key={req.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card p-5 flex items-center gap-4"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-white flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${req.color}, ${req.color}80)` }}
                  >
                    {req.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-space font-bold text-sm text-white">{req.name}</h3>
                      <span className="text-[10px] text-white/40 flex items-center gap-0.5">
                        <Clock className="w-3 h-3" /> {req.time}
                      </span>
                    </div>
                    <p className="text-xs text-white/50 flex items-center gap-1 mb-2">
                      <School className="w-3 h-3" /> {req.school}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-white/40">{req.mutual} mutual connections</span>
                      <div className="flex gap-1.5">
                        {req.skills.map(s => (
                          <span key={s} className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: `${req.color}15`, color: req.color }}>{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-primary to-secondary text-white"
                    >
                      <Check className="w-3.5 h-3.5" /> Accept
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-8 h-8 glass rounded-xl border border-white/10 flex items-center justify-center text-white/50 hover:text-red-400 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
