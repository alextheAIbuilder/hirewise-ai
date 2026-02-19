"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const features = [
  {
    id: "resume-scoring",
    tag: "AI Resume Scoring",
    title: "Score every resume in milliseconds",
    desc: "Our NLP model reads resumes the way your best recruiter would — understanding context, not just keywords. It scores 300+ signals per resume: skills depth, career progression, cultural indicators, and role-specific fit.",
    bullets: [
      "Configurable scoring rubrics per role",
      "Explains every score in plain English",
      "Handles PDFs, Word docs, and LinkedIn profiles",
      "Learns from your past hiring decisions",
    ],
    metric: { value: "1,000+", label: "resumes screened per minute" },
    visual: (
      <div className="space-y-3">
        {[
          { name: "Skills Match", score: 96, color: "indigo" },
          { name: "Experience Level", score: 88, color: "coral" },
          { name: "Culture Fit", score: 91, color: "indigo" },
          { name: "Growth Potential", score: 84, color: "coral" },
          { name: "Communication", score: 79, color: "indigo" },
        ].map((item, i) => (
          <div key={item.name} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600 font-medium">{item.name}</span>
              <span
                className={
                  item.color === "indigo" ? "text-indigo-600 font-bold" : "text-coral-500 font-bold"
                }
              >
                {item.score}%
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${item.score}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className={`h-full rounded-full ${
                  item.color === "indigo"
                    ? "bg-gradient-to-r from-indigo-500 to-indigo-400"
                    : "bg-gradient-to-r from-coral-500 to-coral-400"
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "bias-detection",
    tag: "Bias Detection",
    title: "Hire for talent, not familiarity",
    desc: "HireWise AI's bias engine anonymizes candidate data, flags discriminatory language in job postings, and alerts you when demographic patterns emerge in your pipeline. Build diverse teams by design.",
    bullets: [
      "Name, gender, and age anonymization",
      "Real-time job description bias scanner",
      "Demographic distribution monitoring",
      "Audit trail for compliance reporting",
    ],
    metric: { value: "80%", label: "reduction in hiring bias" },
    visual: (
      <div className="space-y-4">
        {/* Bias score gauge */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-600 text-sm font-medium">Bias Risk Score</span>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
              Very Low
            </span>
          </div>
          <div className="relative h-4 bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 rounded-full">
            <motion.div
              initial={{ left: "50%" }}
              whileInView={{ left: "8%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, type: "spring" }}
              className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-2 border-green-500 rounded-full shadow-md"
              style={{ position: "absolute" }}
            />
          </div>
          <div className="flex justify-between text-xs text-slate-400 mt-1.5">
            <span>Low</span>
            <span>Medium</span>
            <span>High</span>
          </div>
        </div>

        {/* Anonymized card */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4">
          <div className="text-xs font-semibold text-indigo-500 mb-2 uppercase tracking-wider">
            Candidate #2847 — Anonymized
          </div>
          <div className="space-y-2">
            {["Name & Photo: Hidden", "Age & Gender: Hidden", "University: Hidden", "Skills & Experience: Visible"].map(
              (item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span
                    className={
                      i < 3
                        ? "w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0"
                        : "w-4 h-4 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0"
                    }
                  >
                    {i < 3 ? (
                      <span className="text-slate-400 text-xs">—</span>
                    ) : (
                      <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </span>
                  <span className={i < 3 ? "text-slate-400" : "text-slate-700 font-medium"}>
                    {item}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "auto-scheduling",
    tag: "Auto-Scheduling",
    title: "Interviews booked. Automatically.",
    desc: "When candidates are shortlisted, HireWise AI checks everyone's calendars and proposes optimal interview slots — then books them without a single email thread. Works with Google Calendar, Outlook, and more.",
    bullets: [
      "Multi-timezone intelligent scheduling",
      "Panel interview coordination",
      "Automated reminders and follow-ups",
      "1-click rescheduling for candidates",
    ],
    metric: { value: "12 hrs", label: "saved per hire on scheduling" },
    visual: (
      <div className="space-y-3">
        {/* Calendar mockup */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="bg-indigo-600 text-white px-4 py-3 flex items-center justify-between">
            <span className="text-sm font-semibold">February 2026</span>
            <div className="flex gap-2 text-xs">
              <span className="bg-white/20 px-2 py-1 rounded">◀</span>
              <span className="bg-white/20 px-2 py-1 rounded">▶</span>
            </div>
          </div>
          <div className="p-3 grid grid-cols-7 gap-1 text-center text-xs">
            {["M", "T", "W", "T", "F", "S", "S"].map((d) => (
              <div key={d} className="text-slate-400 font-medium py-1">
                {d}
              </div>
            ))}
            {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => {
              const booked = [12, 15, 19, 22].includes(day);
              const today = day === 19;
              return (
                <div
                  key={day}
                  className={`py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    today
                      ? "bg-indigo-600 text-white"
                      : booked
                      ? "bg-coral-100 text-coral-600 border border-coral-200"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming interviews */}
        <div className="space-y-2">
          {[
            { time: "Feb 22 · 10:00 AM", candidate: "Alex Chen", type: "Technical Round" },
            { time: "Feb 22 · 2:00 PM", candidate: "Marcus Lee", type: "Culture Fit" },
          ].map((interview, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex items-center gap-3"
            >
              <div className="w-2 h-2 bg-coral-500 rounded-full flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-slate-700 text-sm font-semibold truncate">
                  {interview.candidate}
                </div>
                <div className="text-slate-400 text-xs">
                  {interview.time} · {interview.type}
                </div>
              </div>
              <span className="bg-green-50 text-green-600 text-xs px-2 py-1 rounded-full font-medium">
                Confirmed
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function Features() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-24 relative bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block bg-indigo-50 text-indigo-600 font-semibold text-sm px-4 py-2 rounded-full mb-4">
            Core Features
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            The AI recruiting{" "}
            <span className="gradient-text">powerhouse</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Three game-changing capabilities that transform how your team
            sources, evaluates, and hires top talent.
          </p>
        </motion.div>

        {/* Tab navigation */}
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="lg:w-1/3 space-y-3">
            {features.map((f, i) => (
              <motion.button
                key={f.id}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                onClick={() => setActive(i)}
                className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 ${
                  active === i
                    ? "border-indigo-500 bg-indigo-50 shadow-lg shadow-indigo-500/10"
                    : "border-slate-100 bg-white hover:border-indigo-200 hover:bg-indigo-50/50"
                }`}
              >
                <span
                  className={`text-xs font-bold uppercase tracking-wider block mb-1 ${
                    active === i ? "text-indigo-500" : "text-slate-400"
                  }`}
                >
                  {f.tag}
                </span>
                <span
                  className={`text-base font-semibold ${
                    active === i ? "text-indigo-900" : "text-slate-700"
                  }`}
                >
                  {f.title}
                </span>
                {active === i && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-2 text-sm text-slate-500"
                  >
                    {f.metric.value}{" "}
                    <span className="text-xs">{f.metric.label}</span>
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>

          {/* Feature detail */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:w-2/3 bg-slate-50 rounded-3xl p-8 border border-slate-100"
          >
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div>
                <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full mb-4">
                  {features[active].tag}
                </span>
                <h3 className="text-2xl font-black text-slate-900 mb-3">
                  {features[active].title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {features[active].desc}
                </p>
                <ul className="space-y-2.5">
                  {features[active].bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm">
                      <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg
                          className="w-3 h-3 text-white"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-slate-600">{b}</span>
                    </li>
                  ))}
                </ul>

                {/* Metric badge */}
                <div className="mt-6 inline-flex items-center gap-3 bg-white border border-indigo-100 rounded-2xl px-5 py-3 shadow-sm">
                  <div className="text-3xl font-black text-indigo-600">
                    {features[active].metric.value}
                  </div>
                  <div className="text-slate-500 text-sm">
                    {features[active].metric.label}
                  </div>
                </div>
              </div>

              <div>{features[active].visual}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
