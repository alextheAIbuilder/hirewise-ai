"use client";

export default function Footer() {
  const links = {
    Product: ["AI Resume Scoring", "Bias Detection", "Auto-Scheduling", "Analytics", "Integrations", "Changelog"],
    Company: ["About", "Blog", "Careers", "Press", "Partners", "Contact"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR", "EEOC Compliance"],
    Resources: ["Documentation", "API Reference", "Case Studies", "Help Center", "Community"],
  };

  return (
    <footer className="bg-slate-900 text-white py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <span className="font-bold text-lg">HireWise AI</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              AI-powered recruiting that finds top talent faster, eliminates bias, and
              schedules interviews automatically.
            </p>
            <div className="flex gap-3">
              {[
                { label: "T", title: "Twitter" },
                { label: "L", title: "LinkedIn" },
                { label: "G", title: "GitHub" },
              ].map((social) => (
                <a
                  key={social.title}
                  href="#"
                  aria-label={social.title}
                  className="w-8 h-8 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-colors text-xs font-bold"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <div className="text-white text-sm font-semibold mb-4">{category}</div>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-slate-600 text-sm">
            © 2026 HireWise AI, Inc. All rights reserved.
          </div>

          {/* Trust badges */}
          <div className="flex items-center gap-4">
            {["SOC 2", "GDPR", "EEOC"].map((badge) => (
              <span
                key={badge}
                className="text-slate-500 border border-slate-700 rounded-full px-3 py-1 text-xs font-mono"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="flex gap-4">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-slate-600 hover:text-slate-400 text-xs transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
