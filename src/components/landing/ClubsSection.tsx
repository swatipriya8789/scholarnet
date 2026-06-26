"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { clubs } from "@/lib/utils";
import { Users, ArrowRight, X } from "lucide-react";

const clubDetails: Record<string, { desc: string; tags: string[]; featured: string[] }> = {
  "Coding Club": {
    desc: "Build real software, learn algorithms, compete in hackathons, and connect with developers worldwide.",
    tags: ["Web Dev", "Algorithms", "Hackathons", "Open Source"],
    featured: ["Monthly Hackathon", "Code Reviews", "Mentorship"],
  },
  "FinTech Club": {
    desc: "Explore financial technology, build fintech products, and learn from industry professionals.",
    tags: ["Blockchain", "Payments", "Investing", "Analysis"],
    featured: ["Trading Sims", "Startup Pitches", "Expert Talks"],
  },
  "Robotics Club": {
    desc: "Design, build, and program robots. Compete in national championships and push engineering boundaries.",
    tags: ["Arduino", "CAD", "AI", "Competitions"],
    featured: ["Build Battles", "Competitions", "Engineering Talks"],
  },
  "Debate Club": {
    desc: "Sharpen critical thinking, public speaking, and argumentation skills through structured debates.",
    tags: ["Public Speaking", "Research", "Critical Thinking"],
    featured: ["Weekly Debates", "National Comps", "Speech Training"],
  },
  "Science Club": {
    desc: "Run experiments, read research, collaborate on projects, and present at science fairs.",
    tags: ["Research", "Experiments", "Biology", "Chemistry"],
    featured: ["Lab Sessions", "Research Grants", "Science Fairs"],
  },
  "Design Club": {
    desc: "Create beautiful UI/UX, brand identities, and visual content. Build a world-class design portfolio.",
    tags: ["UI/UX", "Figma", "Branding", "Motion"],
    featured: ["Design Sprints", "Portfolio Reviews", "Brand Projects"],
  },
};

export default function ClubsSection() {
  const [selectedClub, setSelectedClub] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="clubs" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />
        {/* Animated background circles */}
        {clubs.map((club, i) => (
          <motion.div
            key={club.name}
            animate={{
              x: [0, 20, 0],
              y: [0, -20, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, delay: i * 0.5 }}
            className="absolute opacity-5 rounded-full blur-[80px]"
            style={{
              width: "300px",
              height: "300px",
              background: club.color,
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 2) * 40}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-6"
          >
            <span className="text-sm font-medium text-secondary">12,000+ Clubs</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-space font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4"
          >
            Join Your{" "}
            <span className="gradient-text">Community</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            Explore clubs like planets in your galaxy. Click to zoom in and discover your community.
          </motion.p>
        </div>

        {/* Clubs Grid - Planet Style */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6 mb-12">
          {clubs.map((club, i) => (
            <motion.div
              key={club.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              onClick={() => setSelectedClub(club.name)}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative cursor-pointer group"
            >
              {/* Planet Card */}
              <div
                className="relative glass-card p-6 md:p-8 text-center overflow-hidden transition-all duration-300"
                style={{
                  borderColor: hoveredIndex === i ? `${club.color}50` : undefined,
                  boxShadow: hoveredIndex === i ? `0 0 40px ${club.color}25` : undefined,
                }}
              >
                {/* Orbit rings */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12 + i * 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <div
                    className="rounded-full border border-dashed"
                    style={{
                      width: "85%",
                      height: "85%",
                      borderColor: `${club.color}20`,
                    }}
                  />
                </motion.div>

                {/* Planet icon */}
                <motion.div
                  animate={{
                    scale: hoveredIndex === i ? [1, 1.1, 1] : 1,
                    y: hoveredIndex === i ? [0, -4, 0] : 0,
                  }}
                  transition={{ duration: 1.5, repeat: hoveredIndex === i ? Infinity : 0 }}
                  className="relative z-10 text-4xl md:text-5xl mb-4"
                >
                  {club.icon}
                </motion.div>

                <h3 className="font-space font-bold text-base md:text-lg text-white mb-1 relative z-10">
                  {club.name}
                </h3>
                <div
                  className="text-sm font-semibold relative z-10"
                  style={{ color: club.color }}
                >
                  {club.members} members
                </div>

                {/* Glow background */}
                <motion.div
                  animate={{ opacity: hoveredIndex === i ? 0.15 : 0.05 }}
                  className="absolute inset-0 rounded-2xl"
                  style={{ background: `radial-gradient(circle, ${club.color}, transparent 70%)` }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Club Modal */}
        <AnimatePresence>
          {selectedClub && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
              onClick={() => setSelectedClub(null)}
            >
              <motion.div
                initial={{ scale: 0.8, y: 40 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 40 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-card p-8 max-w-lg w-full relative"
                style={{
                  borderColor: `${clubs.find(c => c.name === selectedClub)?.color}40`,
                  boxShadow: `0 0 60px ${clubs.find(c => c.name === selectedClub)?.color}30`,
                }}
              >
                <button
                  onClick={() => setSelectedClub(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                {(() => {
                  const club = clubs.find(c => c.name === selectedClub)!;
                  const detail = clubDetails[selectedClub];
                  return (
                    <>
                      <div className="flex items-center gap-4 mb-6">
                        <div
                          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                          style={{ background: `${club.color}20` }}
                        >
                          {club.icon}
                        </div>
                        <div>
                          <h3 className="font-space font-bold text-xl text-white">{club.name}</h3>
                          <div className="flex items-center gap-1.5 mt-1">
                            <Users className="w-3.5 h-3.5" style={{ color: club.color }} />
                            <span className="text-sm" style={{ color: club.color }}>{club.members} members worldwide</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-white/70 mb-6 leading-relaxed">{detail.desc}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {detail.tags.map(tag => (
                          <span
                            key={tag}
                            className="text-xs px-3 py-1 rounded-full"
                            style={{ background: `${club.color}15`, color: club.color, border: `1px solid ${club.color}30` }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="space-y-2 mb-6">
                        {detail.featured.map(feat => (
                          <div key={feat} className="flex items-center gap-2 text-sm text-white/70">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: club.color }} />
                            {feat}
                          </div>
                        ))}
                      </div>
                      <button
                        className="w-full py-3 rounded-xl font-semibold text-white text-center"
                        style={{ background: `linear-gradient(135deg, ${club.color}80, ${club.color}40)` }}
                      >
                        Join {club.name} <ArrowRight className="inline w-4 h-4 ml-1" />
                      </button>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
