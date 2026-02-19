"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const integrations = [
  { name: "Greenhouse", category: "ATS", color: "#24A47F", icon: "GH" },
  { name: "Lever", category: "ATS", color: "#1FBAD6", icon: "LV" },
  { name: "Workday", category: "HRIS", color: "#F36E21", icon: "WD" },
  { name: "BambooHR", category: "HRIS", color: "#73BC42", icon: "BB" },
  { name: "Google Calendar", category: "Scheduling", color: "#4285F4", icon: "GC" },
  { name: "Outlook", category: "Scheduling", color: "#0078D4", icon: "OL" },
  { name: "Slack", category: "Notifications", color: "#4A154B", icon: "SL" },
  { name: "MS Teams", category: "Notifications", color: "#6264A7", icon: "MT" },
  { name: "LinkedIn", category: "Sourcing", color: "#0A66C2", icon: "LI" },
  { name: "Indeed", category: "Sourcing", color: "#2164F3", icon: "IN" },
  { name: "Zoom", category: "Interviews", color: "#2D8CFF", icon: "ZM" },
  { name: "Google Meet", category: "Interviews", color: "#34A853", icon: "GM" },
  { name: "Zapier", category: "Automation", color: "#FF4A00", icon: "ZP" },
  { name: "Salesforce", category: "CRM", color: "#00A1E0", icon: "SF" },
  { name: "Okta", category: "SSO", color: "#007DC1", icon: "OK" },
  { name: "Rippling", category: "HRIS", color: "#FFB800", icon: "RP" },
];

const categories = ["All", "ATS", "HRIS", "Scheduling", "Sourcing", "Interviews"];

export default function Integrations() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="integrations" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block bg-indigo-50 text-indigo-600 font-semibold text-sm px-4 py-2 rounded-full mb-4">
            Integrations
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            Plugs into your{" "}
            <span className="gradient-text">HR stack</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            50+ native integrations with the tools your team already uses. 
            Set up in minutes, not weeks.
          </p>
        </motion.div>

        {/* Integration grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 mb-12">
          {integrations.map((integration, i) => (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.04 }}
              whileHover={{ scale: 1.05, y: -3 }}
              className="bg-white rounded-2xl border-2 border-slate-100 hover:border-indigo-200 p-4 flex items-center gap-3 cursor-default transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{ backgroundColor: integration.color }}
              >
                {integration.icon}
              </div>
              <div className="min-w-0">
                <div className="text-slate-800 text-sm font-semibold truncate">
                  {integration.name}
                </div>
                <div className="text-slate-400 text-xs">{integration.category}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-3 gap-6 bg-indigo-600 rounded-3xl p-8 text-white text-center"
        >
          {[
            { value: "50+", label: "Native integrations" },
            { value: "5 min", label: "Average setup time" },
            { value: "REST API", label: "Custom integrations" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-black mb-1">{stat.value}</div>
              <div className="text-indigo-200 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-8"
        >
          <a
            href="#"
            className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold inline-flex items-center gap-1"
          >
            Browse all integrations
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
