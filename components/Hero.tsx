"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const candidates = [
  { name: "Alex Chen", role: "Senior Engineer", score: 94, skills: ["React", "Node.js", "AWS"], match: "Top Match" },
  { name: "Sarah Kim", role: "Product Designer", score: 88, skills: ["Figma", "Research", "Prototyping"], match: "Strong Fit" },
  { name: "Marcus Lee", role: "Data Scientist", score: 91, skills: ["Python", "ML", "SQL"], match: "Excellent" },
  { name: "Priya Patel", role: "DevOps Engineer", score: 87, skills: ["K8s", "Terraform", "CI/CD"], match: "Great Fit" },
];

function CandidateCard({ candidate, index }: { candidate: typeof candidates[0]; index: number }) {
  const colors = ["bg-indigo-500", "bg-coral-500", "bg-purple-500", "bg-teal-500"];
  const bgColor = colors[index % colors.length];

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8 + index * 0.15, duration: 0.5 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-100 p-4 flex items-center gap-3"
    >
      <div className={`w-10 h-10 rounded-xl ${bgColor} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
        {candidate.name.split(" ").map(n => n[0]).join("")}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-slate-900 text-sm font-semibold truncate">{candidate.name}</span>
          <span className="text-indigo-600 font-bold text-sm flex-shrink-0">{candidate.score}%</span>
        </div>
        <div className="text-slate-500 text-xs mb-2">{candidate.role}</div>
        {/* Score bar */}
        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${candidate.score}%` }}
            transition={{ delay: 1 + index * 0.15, duration: 0.8 }}
            className="h-full bg-gradient-to-r from-indigo-500 to-coral-500 rounded-full"
          />
        </div>
      </div>
      <span className="text-xs bg-green-50 text-green-700 font-medium px-2 py-0.5 rounded-full flex-shrink-0">
        {candidate.match}
      </span>
    </motion.div>
  );
}

export default function Hero() {
  const [activeJob, setActiveJob] = useState(0);
  const jobs = ["Senior Engineer", "Product Designer", "Data Scientist"];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveJob((prev) => (prev + 1) % jobs.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden mesh-bg pt-20">
      {/* Decorative dots */}
      <div className="absolute inset-0 dot-pattern opacity-40" />

      {/* Floating blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-coral-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-2 mb-6"
            >
              <span className="text-xl">🤖</span>
              <span className="text-indigo-700 text-sm font-semibold">AI-Powered Recruiting</span>
              <span className="bg-coral-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">NEW</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-black text-slate-900 leading-tight mb-6 font-display"
            >
              Hire Smarter{" "}
              <br />
              <span className="gradient-text">with AI</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-600 text-xl leading-relaxed mb-8 max-w-lg"
            >
              Screen 1,000 resumes in seconds. Our AI finds the perfect{" "}
              <span className="text-indigo-600 font-semibold">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeJob}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="inline-block"
                  >
                    {jobs[activeJob]}
                  </motion.span>
                </AnimatePresence>
              </span>{" "}
              while eliminating bias.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <a
                href="#demo"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all duration-200 hover:scale-105 shadow-xl shadow-indigo-500/30 text-center"
              >
                Request Demo →
              </a>
              <a
                href="#how-it-works"
                className="border-2 border-slate-200 hover:border-indigo-300 text-slate-700 font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-200 hover:bg-indigo-50 text-center"
              >
                See How It Works
              </a>
            </motion.div>

            {/* ROI stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-8"
            >
              {[
                { value: "60%", label: "Faster hiring" },
                { value: "3x", label: "Better quality hires" },
                { value: "80%", label: "Reduction in bias" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-black text-indigo-600 font-display">{stat.value}</div>
                  <div className="text-slate-500 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — AI matching visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Main card */}
            <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200 border border-slate-100 p-6">
              {/* Job posting header */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="text-slate-900 font-bold">AI Matching Engine</div>
                  <div className="text-slate-500 text-sm">Analyzing 847 applications...</div>
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 border-2 border-indigo-200 border-t-indigo-600 rounded-full"
                />
              </div>

              {/* Progress bar */}
              <div className="mb-6">
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>Screening progress</span>
                  <span className="text-indigo-600 font-semibold">94% complete</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "94%" }}
                    transition={{ duration: 2, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-indigo-500 to-coral-500 rounded-full"
                  />
                </div>
              </div>

              {/* Candidate cards */}
              <div className="space-y-3">
                {candidates.map((candidate, i) => (
                  <CandidateCard key={candidate.name} candidate={candidate} index={i} />
                ))}
              </div>

              {/* Bottom metrics */}
              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-100">
                {[
                  { value: "847", label: "Screened" },
                  { value: "42", label: "Shortlisted" },
                  { value: "4", label: "Top Picks" },
                ].map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="text-slate-900 font-bold text-lg">{m.value}</div>
                    <div className="text-slate-500 text-xs">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-coral-500 text-white rounded-2xl px-4 py-2 shadow-lg"
            >
              <div className="text-xs font-medium">Time saved</div>
              <div className="text-xl font-black">12 hrs</div>
            </motion.div>

            {/* Bias-free badge */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 bg-white border border-slate-200 rounded-2xl px-4 py-2 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-xs">✓</span>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Bias score</div>
                  <div className="text-sm font-bold text-green-600">Bias-free</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Trusted by */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-20 text-center"
        >
          <p className="text-slate-400 text-sm mb-6 uppercase tracking-widest font-medium">Trusted by HR teams at</p>
          <div className="flex flex-wrap justify-center gap-8 items-center">
            {["Stripe", "Notion", "Figma", "Linear", "Vercel", "Supabase"].map((company) => (
              <span key={company} className="text-slate-300 font-bold text-lg tracking-wide hover:text-slate-500 transition-colors cursor-default">
                {company}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
