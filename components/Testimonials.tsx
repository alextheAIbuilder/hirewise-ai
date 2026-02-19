"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    quote:
      "HireWise AI cut our screening time from 3 weeks to 3 days. We filled 12 senior roles in Q1 that would have taken us all year. The quality of candidates is night and day.",
    name: "James Liu",
    role: "Head of Talent",
    company: "Vanta",
    avatar: "JL",
    avatarBg: "#4F46E5",
    stars: 5,
  },
  {
    quote:
      "The bias detection feature changed how we think about hiring. We went from 23% diverse hires to 51% in two quarters. That's not just a number — it's transformed our team culture.",
    name: "Amara Osei",
    role: "Chief People Officer",
    company: "Lattice",
    avatar: "AO",
    avatarBg: "#F97316",
    stars: 5,
  },
  {
    quote:
      "I used to spend 2 hours a day just scheduling interviews. Now it's zero. HireWise AI handles it all, and candidates actually love the experience — we've seen offer acceptance jump 28%.",
    name: "Tom Brinkley",
    role: "Senior Recruiter",
    company: "Figma",
    avatar: "TB",
    avatarBg: "#7C3AED",
    stars: 5,
  },
  {
    quote:
      "We tried 3 other AI recruiting tools. HireWise is the only one that actually explains its decisions — we can see exactly why a candidate was scored the way they were. That transparency is everything.",
    name: "Priya Sharma",
    role: "VP Engineering",
    company: "Stripe",
    avatar: "PS",
    avatarBg: "#0EA5E9",
    stars: 5,
  },
  {
    quote:
      "Our recruiting team of 4 is now operating like a team of 12. We're hiring at 4x the pace with the same headcount, and our new hires are staying longer. The ROI is undeniable.",
    name: "Carlos Mendez",
    role: "COO",
    company: "Ramp",
    avatar: "CM",
    avatarBg: "#10B981",
    stars: 5,
  },
  {
    quote:
      "The AI resume scoring is scary accurate. It surfaced a candidate we would have passed over who is now our best engineer. I don't know how we hired before this.",
    name: "Sophie Walsh",
    role: "CTO",
    company: "Loom",
    avatar: "SW",
    avatarBg: "#F59E0B",
    stars: 5,
  },
];

const logoBar = [
  "Stripe", "Notion", "Linear", "Figma", "Vercel", "Supabase", "Ramp", "Brex"
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Logo bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <p className="text-slate-400 text-sm uppercase tracking-widest font-medium mb-8">
            Trusted by people teams at world-class companies
          </p>
          <div className="flex flex-wrap justify-center gap-10 items-center">
            {logoBar.map((logo) => (
              <span
                key={logo}
                className="text-slate-300 hover:text-slate-500 font-bold text-xl tracking-wide cursor-default transition-colors"
              >
                {logo}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-block bg-indigo-50 text-indigo-600 font-semibold text-sm px-4 py-2 rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            HR teams{" "}
            <span className="gradient-text">love us</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Don&apos;t take our word for it. Here&apos;s what real recruiting teams say.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl border-2 border-slate-100 hover:border-indigo-200 p-6 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 card-hover"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <svg
                    key={j}
                    className="w-4 h-4 text-amber-400"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <blockquote className="text-slate-600 text-sm leading-relaxed mb-6">
                &quot;{t.quote}&quot;
              </blockquote>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ backgroundColor: t.avatarBg }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-slate-900 text-sm font-semibold">{t.name}</div>
                  <div className="text-slate-400 text-xs">
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
