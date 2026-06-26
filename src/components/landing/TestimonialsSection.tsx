"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { testimonials } from "@/lib/utils";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((i) => (i + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const go = (dir: number) => {
    setDirection(dir);
    setCurrent((i) => (i + dir + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />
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
            <span className="text-sm font-medium text-secondary">Success Stories</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-space font-bold text-3xl sm:text-4xl md:text-5xl text-white"
          >
            From Students to{" "}
            <span className="gradient-text">Leaders</span>
          </motion.h2>
        </div>

        {/* Featured Testimonial */}
        <div className="max-w-4xl mx-auto relative">
          <div className="relative overflow-hidden" style={{ minHeight: "320px" }}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ x: direction * 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -direction * 100, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                <div
                  className="glass-card p-8 md:p-12 animate-hologram"
                  style={{
                    borderColor: `${testimonials[current].color}30`,
                    boxShadow: `0 0 60px ${testimonials[current].color}20`,
                  }}
                >
                  <Quote
                    className="w-12 h-12 mb-6"
                    style={{ color: testimonials[current].color, opacity: 0.4 }}
                  />

                  <blockquote className="text-xl md:text-2xl text-white/90 font-space leading-relaxed mb-8 italic">
                    "{testimonials[current].quote}"
                  </blockquote>

                  <div className="flex items-center gap-4">
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg text-white"
                      style={{ background: `linear-gradient(135deg, ${testimonials[current].color}80, ${testimonials[current].color}40)` }}
                    >
                      {testimonials[current].avatar}
                    </motion.div>
                    <div>
                      <div className="font-space font-bold text-white">{testimonials[current].name}</div>
                      <div className="text-sm text-white/60">{testimonials[current].role}</div>
                      <div
                        className="text-xs font-semibold mt-0.5"
                        style={{ color: testimonials[current].color }}
                      >
                        {testimonials[current].age} on ScholarNet
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => go(-1)}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className="h-1.5 rounded-full transition-all duration-300"
                  animate={{ width: i === current ? 24 : 8 }}
                  style={{
                    background: i === current
                      ? testimonials[i].color
                      : "rgba(255,255,255,0.2)",
                  }}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => go(1)}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Mini cards row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {testimonials.map((t, i) => (
            <motion.button
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className="glass-card p-4 text-left transition-all duration-200 hover:border-white/20 cursor-pointer"
              style={{
                borderColor: i === current ? `${t.color}40` : undefined,
                boxShadow: i === current ? `0 0 20px ${t.color}20` : undefined,
              }}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: `${t.color}40` }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-xs text-white">{t.name}</div>
                  <div className="text-[10px]" style={{ color: t.color }}>{t.age}</div>
                </div>
              </div>
              <div className="text-xs text-white/50 line-clamp-2">{t.role}</div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
