"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { featuredStudents } from "@/lib/utils";
import { Users, Star, Code, ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

function StudentCard({ student, index }: { student: typeof featuredStudents[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTiltY(((e.clientX - rect.left - rect.width / 2) / rect.width) * 15);
    setTiltX(-((e.clientY - rect.top - rect.height / 2) / rect.height) * 15);
  };

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTiltX(0); setTiltY(0); }}
      onMouseMove={handleMouseMove}
      style={{ perspective: "1000px" }}
      className="flex-shrink-0 w-64 md:w-72"
    >
      <motion.div
        animate={{
          rotateX: tiltX,
          rotateY: tiltY,
          scale: hovered ? 1.05 : 1,
          y: hovered ? -8 : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        style={{
          transformStyle: "preserve-3d",
          boxShadow: hovered ? `0 20px 60px ${student.color}30, 0 0 40px ${student.color}20` : "none",
          borderColor: hovered ? `${student.color}40` : undefined,
        } as React.CSSProperties}
        className="glass-card p-5 relative overflow-hidden cursor-pointer"
      >
        {/* Background glow */}
        <motion.div
          animate={{ opacity: hovered ? 0.15 : 0 }}
          className="absolute inset-0 rounded-2xl"
          style={{ background: `radial-gradient(circle at 50% 0%, ${student.color}, transparent 70%)` }}
        />

        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <motion.div
            animate={{ scale: hovered ? 1.1 : 1 }}
            className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg text-white"
            style={{ background: `linear-gradient(135deg, ${student.color}80, ${student.color}40)` }}
          >
            {student.avatar}
          </motion.div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="mb-4">
          <h3 className="font-space font-bold text-white text-base">{student.name}</h3>
          <p className="text-xs text-white/50 mt-0.5">{student.school}</p>
          <div
            className="text-xs font-semibold mt-1.5 px-2 py-0.5 rounded-full inline-block"
            style={{ background: `${student.color}20`, color: student.color }}
          >
            Age {student.age}
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {student.skills.map((skill) => (
            <span
              key={skill}
              className="text-xs px-2 py-0.5 rounded-full border"
              style={{ borderColor: `${student.color}30`, color: "rgba(255,255,255,0.7)", background: `${student.color}08` }}
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
          <div className="text-center">
            <div className="font-orbitron font-bold text-lg" style={{ color: student.color }}>
              {student.projects}
            </div>
            <div className="text-[10px] text-white/50 mt-0.5">Projects</div>
          </div>
          <div className="text-center">
            <div className="font-orbitron font-bold text-lg" style={{ color: student.color }}>
              {student.connections}
            </div>
            <div className="text-[10px] text-white/50 mt-0.5">Connections</div>
          </div>
        </div>

        {/* Hover: Connect Button */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
          className="absolute inset-x-0 bottom-0 px-5 pb-5"
        >
          <button
            className="w-full py-2 rounded-xl text-sm font-semibold text-white text-center transition-all"
            style={{ background: `linear-gradient(135deg, ${student.color}80, ${student.color}40)` }}
          >
            View Profile
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function StudentsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === "right" ? 300 : -300, behavior: "smooth" });
    }
  };

  const checkScroll = () => {
    if (scrollRef.current) {
      setCanScrollLeft(scrollRef.current.scrollLeft > 0);
      setCanScrollRight(
        scrollRef.current.scrollLeft < scrollRef.current.scrollWidth - scrollRef.current.clientWidth - 10
      );
    }
  };

  return (
    <section id="students" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-5"
            >
              <Users className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Rising Stars</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-space font-bold text-3xl sm:text-4xl md:text-5xl text-white"
            >
              Featured{" "}
              <span className="gradient-text">Students</span>
            </motion.h2>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="w-10 h-10 rounded-full glass flex items-center justify-center disabled:opacity-30 text-white"
            >
              <ArrowLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="w-10 h-10 rounded-full glass flex items-center justify-center disabled:opacity-30 text-white"
            >
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <Link href="/explore">
              <button className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all">
                View All →
              </button>
            </Link>
          </div>
        </div>

        {/* Cards Scroll */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {[...featuredStudents, ...featuredStudents].map((student, i) => (
            <StudentCard key={`${student.name}-${i}`} student={student} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-white/50 mb-4">Join 2.4 million students already building their future</p>
          <Link href="/dashboard">
            <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:opacity-90 transition-opacity shadow-glow">
              Create Your Profile →
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
