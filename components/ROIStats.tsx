"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useEffect } from "react";

function AnimatedNumber({
  value,
  suffix = "",
  prefix = "",
  inView,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  inView: boolean;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [inView, value, count]);

  return (
    <span>
      {prefix}
      <motion.span ref={ref}>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

const stats = [
  {
    value: 60,
    suffix: "%",
    label: "Faster time-to-hire",
    desc: "Average reduction in days-to-fill across all roles",
    color: "indigo",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    value: 3,
    suffix: "x",
    label: "Better quality hires",
    desc: "90-day retention rate improvement vs. manual screening",
    color: "coral",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
  },
  {
    value: 80,
    suffix: "%",
    label: "Reduction in bias",
    desc: "Measured improvement in diverse candidate shortlisting",
    color: "indigo",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
  {
    value: 12,
    suffix: " hrs",
    label: "Saved per hire",
    desc: "Average recruiter hours recovered on admin and scheduling",
    color: "coral",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const caseStudy = {
  company: "Meridian Tech",
  industry: "SaaS / 800 employees",
  quote:
    "We scaled from 10 hires/month to 40 hires/month with the same recruiting team. HireWise AI didn't just speed us up — it made every hire better.",
  person: "Rachel Torres",
  title: "VP of People",
  results: [
    { label: "Time-to-hire", before: "42 days", after: "17 days" },
    { label: "Offers accepted", before: "61%", after: "89%" },
    { label: "Recruiter hours/hire", before: "18 hrs", after: "6 hrs" },
  ],
};

export default function ROIStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-coral-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block bg-white/10 text-white font-semibold text-sm px-4 py-2 rounded-full mb-4">
            Proven Results
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Real ROI, not{" "}
            <span className="text-coral-400">just promises</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Across 500+ companies, HireWise AI consistently delivers measurable
            improvements in speed, quality, and inclusion.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`rounded-3xl p-6 border ${
                stat.color === "indigo"
                  ? "bg-indigo-500/10 border-indigo-500/20"
                  : "bg-coral-500/10 border-coral-500/20"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${
                  stat.color === "indigo"
                    ? "bg-indigo-500/20 text-indigo-400"
                    : "bg-coral-500/20 text-coral-400"
                }`}
              >
                {stat.icon}
              </div>
              <div
                className={`text-5xl font-black mb-2 ${
                  stat.color === "indigo" ? "text-indigo-400" : "text-coral-400"
                }`}
              >
                <AnimatedNumber value={stat.value} suffix={stat.suffix} inView={inView} />
              </div>
              <div className="text-white font-semibold mb-1">{stat.label}</div>
              <div className="text-slate-500 text-sm leading-relaxed">{stat.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Case study */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-12"
        >
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-coral-400 text-xs font-bold uppercase tracking-widest block mb-4">
                Case Study — {caseStudy.company}
              </span>
              <blockquote className="text-white text-xl font-medium leading-relaxed mb-6">
                &quot;{caseStudy.quote}&quot;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                  RT
                </div>
                <div>
                  <div className="text-white font-semibold">{caseStudy.person}</div>
                  <div className="text-slate-400 text-sm">{caseStudy.title} · {caseStudy.company}</div>
                </div>
              </div>
              <div className="mt-4 text-slate-500 text-sm">{caseStudy.industry}</div>
            </div>

            <div className="space-y-4">
              <div className="text-slate-400 text-sm font-semibold mb-2 uppercase tracking-wider">
                Before vs. After HireWise AI
              </div>
              {caseStudy.results.map((result, i) => (
                <motion.div
                  key={result.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="bg-white/5 rounded-2xl p-4 border border-white/5"
                >
                  <div className="text-slate-400 text-xs mb-3 font-medium">{result.label}</div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="text-slate-500 text-xs mb-1">Before</div>
                      <div className="text-white font-bold text-lg line-through decoration-red-500/50">
                        {result.before}
                      </div>
                    </div>
                    <svg className="w-5 h-5 text-indigo-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                    <div className="flex-1">
                      <div className="text-slate-400 text-xs mb-1">After</div>
                      <div className="text-indigo-400 font-black text-xl">{result.after}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
