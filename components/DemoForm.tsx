"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const companyTypes = [
  "1–50 employees",
  "51–200 employees",
  "201–1,000 employees",
  "1,000+ employees",
];

export default function DemoForm() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    size: "",
    hires: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="demo" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-coral-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-indigo-50 text-indigo-600 font-semibold text-sm px-4 py-2 rounded-full mb-6">
              Get a Demo
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 leading-tight">
              See HireWise AI in{" "}
              <span className="gradient-text">action</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-8">
              Book a 30-minute personalized demo. We&apos;ll show you exactly how 
              HireWise AI fits your hiring workflow — using your actual job roles.
            </p>

            {/* Benefits list */}
            <div className="space-y-4 mb-8">
              {[
                {
                  icon: "🎯",
                  title: "Personalized to your roles",
                  desc: "We tailor the demo to your open positions",
                },
                {
                  icon: "⚡",
                  title: "Live AI demo",
                  desc: "See real resumes scored in real time",
                },
                {
                  icon: "📊",
                  title: "Custom ROI estimate",
                  desc: "We calculate time and cost savings for your team",
                },
                {
                  icon: "🚀",
                  title: "Same-day setup available",
                  desc: "Start your trial the same day if you like it",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-xl shadow-sm border border-slate-100 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-slate-800 font-semibold text-sm">{item.title}</div>
                    <div className="text-slate-500 text-sm">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3 bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
              <div className="flex -space-x-2">
                {["#4F46E5", "#F97316", "#10B981", "#7C3AED"].map((color, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: color }}
                  >
                    {["JL", "AO", "TB", "PS"][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="text-slate-800 text-sm font-semibold">500+ teams onboarded</div>
                <div className="text-slate-400 text-xs">Average setup time: 5 minutes</div>
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl border-2 border-slate-100 p-8 shadow-xl shadow-slate-200/50"
          >
            {!submitted ? (
              <>
                <h3 className="text-2xl font-black text-slate-900 mb-2">
                  Request Your Demo
                </h3>
                <p className="text-slate-500 text-sm mb-6">
                  We typically respond within 1 business hour.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-700 text-xs font-semibold mb-1.5 block">
                        First name
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        required
                        placeholder="Sarah"
                        className="w-full border-2 border-slate-200 focus:border-indigo-500 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-300 text-sm outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-slate-700 text-xs font-semibold mb-1.5 block">
                        Last name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={form.lastName}
                        onChange={handleChange}
                        required
                        placeholder="Chen"
                        className="w-full border-2 border-slate-200 focus:border-indigo-500 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-300 text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-700 text-xs font-semibold mb-1.5 block">
                      Work email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="sarah@company.com"
                      className="w-full border-2 border-slate-200 focus:border-indigo-500 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-300 text-sm outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-slate-700 text-xs font-semibold mb-1.5 block">
                      Company name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      required
                      placeholder="Acme Inc."
                      className="w-full border-2 border-slate-200 focus:border-indigo-500 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-300 text-sm outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-700 text-xs font-semibold mb-1.5 block">
                        Company size
                      </label>
                      <select
                        name="size"
                        value={form.size}
                        onChange={handleChange}
                        required
                        className="w-full border-2 border-slate-200 focus:border-indigo-500 rounded-xl px-4 py-3 text-slate-800 text-sm outline-none transition-colors bg-white"
                      >
                        <option value="">Select...</option>
                        {companyTypes.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-slate-700 text-xs font-semibold mb-1.5 block">
                        Monthly hires
                      </label>
                      <input
                        type="number"
                        name="hires"
                        value={form.hires}
                        onChange={handleChange}
                        required
                        placeholder="e.g. 10"
                        min="1"
                        className="w-full border-2 border-slate-200 focus:border-indigo-500 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-300 text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all duration-200 hover:scale-[1.02] shadow-xl shadow-indigo-500/25 mt-2"
                  >
                    Request Demo →
                  </button>
                  <p className="text-slate-400 text-xs text-center">
                    No credit card required. Response within 1 hour.
                  </p>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-8"
              >
                <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-5">
                  <svg
                    className="w-10 h-10 text-indigo-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">
                  Demo Requested! 🎉
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">
                  We&apos;ve received your request and will reach out to{" "}
                  <span className="text-indigo-600 font-semibold">{form.email}</span>{" "}
                  within 1 business hour.
                </p>
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-left space-y-2">
                  <div className="text-slate-700 text-sm font-semibold">What to expect:</div>
                  {[
                    "A confirmation email with calendar invite options",
                    "A personalized demo agenda based on your team size",
                    "A custom ROI report before the demo",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-500 text-xs">
                      <div className="w-4 h-4 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-2.5 h-2.5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
