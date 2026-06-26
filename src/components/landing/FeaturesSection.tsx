"use client";

import { motion } from "framer-motion";
import { features } from "@/lib/utils";
import { useState } from "react";

function Feature3DCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setRotateY(((e.clientX - centerX) / rect.width) * 20);
    setRotateX(-((e.clientY - centerY) / rect.height) * 20);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{
        perspective: "1000px",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setRotateX(0); setRotateY(0); }}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        animate={{
          rotateX: hovered ? rotateX : 0,
          rotateY: hovered ? rotateY : 0,
          scale: hovered ? 1.05 : 1,
          z: hovered ? 40 : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative glass-card p-6 md:p-8 cursor-pointer group h-full"
      >
        {/* Glow overlay */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 blur-xl -z-10`}
        />
        
        {/* Border glow */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          className={`absolute inset-0 rounded-2xl border bg-gradient-to-br ${feature.color}`}
          style={{ 
            background: "transparent",
            WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "destination-out",
          }}
        />

        {/* Icon */}
        <motion.div
          animate={{ 
            scale: hovered ? 1.2 : 1,
            rotateZ: hovered ? 10 : 0,
          }}
          transition={{ type: "spring", stiffness: 400 }}
          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-5 shadow-lg`}
        >
          {feature.icon}
        </motion.div>

        <h3 className="font-space font-bold text-lg md:text-xl text-white mb-3 group-hover:gradient-text transition-all">
          {feature.title}
        </h3>
        <p className="text-white/60 text-sm leading-relaxed">{feature.desc}</p>

        {/* Arrow indicator */}
        <motion.div
          animate={{ x: hovered ? 4 : 0, opacity: hovered ? 1 : 0.4 }}
          className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-primary"
        >
          Explore more
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function FeaturesSection() {
  return (
    <section id="features" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <span className="text-sm font-medium text-primary">Everything You Need</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-space font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-5"
          >
            Why Choose{" "}
            <span className="gradient-text">ScholarNet?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            A complete ecosystem designed to help students grow, connect, and succeed — from kindergarten to career.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {features.map((feature, i) => (
            <Feature3DCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
