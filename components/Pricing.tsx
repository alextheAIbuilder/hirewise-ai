"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const plans = [
  {
    name: "Starter",
    price: { monthly: 149, annual: 99 },
    seats: "Up to 5 users",
    desc: "For small teams making their first hires smarter.",
    features: [
      "500 AI resume screenings/mo",
      "Basic bias detection",
      "Google Calendar integration",
      "1-click scheduling",
      "Email support",
      "Basic analytics",
    ],
    cta: "Start Free Trial",
    highlight: false,
  },
  {
    name: "Growth",
    price: { monthly: 399, annual: 269 },
    seats: "Up to 25 users",
    desc: "For scaling companies with active hiring pipelines.",
    features: [
      "Unlimited AI screenings",
      "Advanced bias detection",
      "All calendar integrations",
      "Panel interview scheduling",
      "ATS integrations (Greenhouse, Lever)",
      "Priority support",
      "Advanced analytics & reports",
      "Custom scoring rubrics",
      "Slack / Teams notifications",
    ],
    cta: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: { monthly: null, annual: null },
    seats: "Unlimited users",
    desc: "Custom AI for high-volume enterprise hiring.",
    features: [
      "Everything in Growth",
      "Custom AI model training",
      "Dedicated infrastructure",
      "HRIS integrations (Workday, SAP)",
      "GDPR & EEOC compliance tools",
      "Dedicated success manager",
      "Custom SLA & uptime guarantee",
      "SSO / SAML",
      "Audit logs & compliance reports",
    ],
    cta: "Talk to Sales",
    highlight: false,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pricing" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-block bg-indigo-50 text-indigo-600 font-semibold text-sm px-4 py-2 rounded-full mb-4">
            Pricing
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            Simple, predictable{" "}
            <span className="gradient-text">pricing</span>
          </h2>
          <p className="text-slate-500 text-lg mb-8">
            No per-seat surprises. Scale your hiring without scaling your bill.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-1 bg-slate-100 rounded-full p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                !annual
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
                annual
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Annual
              <span className="bg-coral-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                Save 33%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-3xl p-8 flex flex-col border-2 transition-all duration-300 ${
                plan.highlight
                  ? "border-indigo-500 bg-indigo-600 shadow-2xl shadow-indigo-500/25 scale-[1.02]"
                  : "border-slate-100 bg-white hover:border-indigo-200 hover:shadow-xl"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-coral-500 text-white text-xs font-black px-5 py-1.5 rounded-full shadow-lg">
                  MOST POPULAR
                </div>
              )}

              <div className="mb-6">
                <div
                  className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                    plan.highlight ? "text-indigo-300" : "text-slate-400"
                  }`}
                >
                  {plan.seats}
                </div>
                <div
                  className={`text-2xl font-black mb-1 ${
                    plan.highlight ? "text-white" : "text-slate-900"
                  }`}
                >
                  {plan.name}
                </div>
                <div
                  className={`text-sm ${
                    plan.highlight ? "text-indigo-200" : "text-slate-500"
                  }`}
                >
                  {plan.desc}
                </div>
              </div>

              <div className="mb-6">
                {plan.price.monthly ? (
                  <div className="flex items-end gap-1">
                    <span
                      className={`text-5xl font-black ${
                        plan.highlight ? "text-white" : "text-slate-900"
                      }`}
                    >
                      ${annual ? plan.price.annual : plan.price.monthly}
                    </span>
                    <span
                      className={`mb-2 text-sm ${
                        plan.highlight ? "text-indigo-300" : "text-slate-400"
                      }`}
                    >
                      /mo
                    </span>
                  </div>
                ) : (
                  <div
                    className={`text-4xl font-black ${
                      plan.highlight ? "text-white" : "text-slate-900"
                    }`}
                  >
                    Custom
                  </div>
                )}
                {annual && plan.price.monthly && (
                  <div
                    className={`text-sm mt-1 line-through ${
                      plan.highlight ? "text-indigo-300" : "text-slate-400"
                    }`}
                  >
                    ${plan.price.monthly}/mo billed monthly
                  </div>
                )}
              </div>

              <a
                href={plan.name === "Enterprise" ? "#contact" : "#demo"}
                className={`w-full py-3.5 rounded-2xl font-bold text-center mb-6 transition-all duration-200 hover:scale-105 ${
                  plan.highlight
                    ? "bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg"
                    : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/25"
                }`}
              >
                {plan.cta}
              </a>

              <ul className="space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.highlight ? "bg-white/20" : "bg-indigo-50"
                      }`}
                    >
                      <svg
                        className={`w-3 h-3 ${
                          plan.highlight ? "text-white" : "text-indigo-600"
                        }`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className={plan.highlight ? "text-indigo-100" : "text-slate-600"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-slate-400 text-sm mt-8"
        >
          All plans include a 14-day free trial. No credit card required.
        </motion.p>
      </div>
    </section>
  );
}
