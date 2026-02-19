"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Post Your Job",
    desc: "Create a job posting in minutes. Define the role, required skills, and culture fit criteria. Our AI builds a smart scoring rubric automatically.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    color: "indigo",
    connector: true,
  },
  {
    number: "02",
    title: "AI Screens Resumes",
    desc: "Upload or sync your applicant pool. Our AI reads, scores, and ranks every candidate — checking skills, experience, and fit — in seconds, not hours.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
    color: "coral",
    connector: true,
  },
  {
    number: "03",
    title: "Review Top Picks",
    desc: "Get a curated shortlist with AI explanations for every score. Compare candidates side-by-side and approve or skip with one click.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    color: "indigo",
    connector: true,
  },
  {
    number: "04",
    title: "Auto-Schedule Interviews",
    desc: "HireWise AI syncs with your calendar and the candidate's availability, then schedules interviews automatically. Zero back-and-forth emails.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 9v7.5" />
      </svg>
    ),
    color: "coral",
    connector: false,
  },
];

function StepCard({
  step,
  index,
  inView,
}: {
  step: (typeof steps)[0];
  index: number;
  inView: boolean;
}) {
  const isIndigo = step.color === "indigo";

  return (
    <div className="relative flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.15 }}
        className={`relative bg-white rounded-3xl border-2 p-8 text-center card-hover w-full ${
          isIndigo
            ? "border-indigo-100 hover:border-indigo-300"
            : "border-orange-100 hover:border-orange-300"
        }`}
      >
        {/* Number */}
        <div
          className={`text-7xl font-black mb-4 ${
            isIndigo ? "text-indigo-50" : "text-orange-50"
          }`}
        >
          {step.number}
        </div>

        {/* Icon circle */}
        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 -mt-10 relative z-10 ${
            isIndigo
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
              : "bg-coral-500 text-white shadow-lg shadow-orange-500/30"
          }`}
        >
          {step.icon}
        </div>

        <h3 className="text-slate-900 text-xl font-bold mb-3">{step.title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
      </motion.div>

      {/* Connector arrow */}
      {step.connector && (
        <div className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20">
          <div className="w-10 h-10 bg-white border-2 border-slate-100 rounded-full flex items-center justify-center shadow-md">
            <svg
              className="w-4 h-4 text-indigo-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="py-24 bg-slate-50 relative">
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-white" style={{clipPath: "ellipse(55% 100% at 50% 0%)"}} />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block bg-indigo-50 text-indigo-600 font-semibold text-sm px-4 py-2 rounded-full mb-4">
            How It Works
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            From posting to hire in{" "}
            <span className="gradient-text">4 steps</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            HireWise AI handles the heavy lifting — screening, scoring, and
            scheduling — so your team can focus on the conversations that matter.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8 relative">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} inView={inView} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center mt-16"
        >
          <a
            href="#demo"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:scale-105 shadow-xl shadow-indigo-500/25"
          >
            See It Live
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
