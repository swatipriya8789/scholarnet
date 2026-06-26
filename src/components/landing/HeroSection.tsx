"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { stats } from "@/lib/utils";
import { ArrowRight, Play, Sparkles, TrendingUp } from "lucide-react";

const GlobeScene = dynamic(() => import("@/components/three/GlobeScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-32 h-32 rounded-full border border-primary/30 animate-pulse" />
    </div>
  ),
});

const words = ["Students", "Builders", "Dreamers", "Innovators", "Founders", "Leaders"];

function AnimatedCounter({ target, suffix = "" }: { target: string; suffix?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="font-orbitron font-bold text-2xl md:text-3xl gradient-text"
    >
      {target}
    </motion.span>
  );
}

function FloatingBadge({
  text, icon, delay, x, y, color
}: { text: string; icon: string; delay: number; x: string; y: string; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      className="absolute hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl backdrop-blur-md border"
      style={{
        left: x, top: y,
        background: `${color}15`,
        borderColor: `${color}30`,
        boxShadow: `0 0 20px ${color}20`,
      }}
    >
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: delay * 0.5 }}
        className="text-lg"
      >
        {icon}
      </motion.div>
      <span className="text-xs font-semibold text-white/90 whitespace-nowrap">{text}</span>
    </motion.div>
  );
}

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 30, stiffness: 100 });
  const springY = useSpring(mouseY, { damping: 30, stiffness: 100 });
  const rotateX = useTransform(springY, [-300, 300], [5, -5]);
  const rotateY = useTransform(springX, [-300, 300], [-5, 5]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX - window.innerWidth / 2);
    mouseY.set(e.clientY - window.innerHeight / 2);
  };

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20"
      onMouseMove={handleMouseMove}
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute inset-0 bg-mesh-gradient opacity-60" />
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* Radial glow blobs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 -left-40 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-1/4 -right-40 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[120px]"
      />

      {/* Globe 3D */}
      <motion.div
        style={{ rotateX, rotateY }}
        className="absolute right-0 top-0 bottom-0 w-full md:w-[55%] opacity-70 md:opacity-90"
      >
        <GlobeScene />
      </motion.div>

      {/* Floating badges around globe */}
      <FloatingBadge text="12K+ Clubs" icon="🏆" delay={1.2} x="62%" y="25%" color="#4f8ef7" />
      <FloatingBadge text="2.4M Students" icon="👥" delay={1.5} x="65%" y="60%" color="#8b5cf6" />
      <FloatingBadge text="New Project!" icon="🚀" delay={1.8} x="55%" y="45%" color="#06b6d4" />
      <FloatingBadge text="Skill Earned!" icon="⭐" delay={2.0} x="70%" y="75%" color="#f97316" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="max-w-[620px]">
          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 backdrop-blur-sm"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4 text-primary" />
            </motion.div>
            <span className="text-sm font-medium text-primary/90">The Future of Student Networking</span>
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-space font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6"
          >
            <span className="text-white">Start Your</span>
            <br />
            <span className="text-white">Professional</span>
            <br />
            <span className="text-white">Journey </span>
            <span className="gradient-text">Before</span>
            <br />
            <span className="text-white">the World</span>
            <br />
            <span className="text-white">Expects It.</span>
          </motion.h1>

          {/* Dynamic word */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="text-white/60 text-lg font-medium">Built for</span>
            <div className="overflow-hidden h-9 flex items-center">
              <motion.div
                key={wordIndex}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="text-2xl font-bold gradient-text font-orbitron"
              >
                {words[wordIndex]}
              </motion.div>
            </div>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-white/60 text-lg leading-relaxed mb-10 max-w-[500px]"
          >
            Build your portfolio, showcase projects, connect with students, discover opportunities, and grow your future with ScholarNet.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-14"
          >
            <Link href="/dashboard">
              <Button variant="primary" size="lg" glow className="font-space text-base">
                Join ScholarNet
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="#students">
              <Button variant="glass" size="lg" className="font-space text-base gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-white fill-white" />
                </div>
                Explore Students
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.1 }}
                className="flex flex-col"
              >
                <div className="font-orbitron font-bold text-xl md:text-2xl gradient-text">
                  {stat.value}
                </div>
                <div className="text-xs text-white/50 mt-0.5">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-9 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
