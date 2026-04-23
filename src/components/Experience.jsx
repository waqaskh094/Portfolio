import { useState } from "react";

const experiences = [
  {
    role: "Software Engineer",
    type: null,
    company: "Shad Consultant Inc. · Etobicoke, ON",
    badge: "Contract · Hybrid",
    date: "Aug 2025 – Present",
    bullets: [
      <>Only technical person on the team — own the full stack end to end with no oversight</>,
      <>Rebuilt the company website from <strong className="text-stone-900 dark:text-zinc-50 font-semibold">WordPress to a custom full-stack app</strong>, cutting user navigation time by ~50%</>,
      <>Built an <strong className="text-stone-900 dark:text-zinc-50 font-semibold">internal employee time management tool</strong> — automates hours, breaks, and salary calculations previously done manually in Excel; reduced admin time by 25%</>,
      <>Maintaining a live <strong className="text-stone-900 dark:text-zinc-50 font-semibold">resume database</strong> for candidate management across client roles</>,
      <>Currently developing a <strong className="text-stone-900 dark:text-zinc-50 font-semibold">RAG-powered resume screening system</strong> to further automate candidate matching</>,
    ],
  },
  {
    role: "Frontend Developer",
    type: "Freelance",
    company: "FutureSoft International Inc.",
    badge: null,
    date: "Mar 2026 – Present",
    bullets: [
      <>Redesigned the <strong className="text-stone-900 dark:text-zinc-50 font-semibold">MBM ERP marketing website</strong> — migrated from static HTML to React + Vite + Tailwind CSS</>,
      <>Delivered animated hero slideshow, frosted-glass contact form, and custom component library</>,
      <>Adapted mid-project to a full design direction pivot from the client</>,
    ],
  },
];

export default function Experience() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggle = (i) => setOpenIdx(openIdx === i ? null : i);

  return (
    <div className="border-b border-stone-200 dark:border-zinc-700 animate-fadeUp [animation-delay:140ms]">
      <div className="font-mono text-xl tracking-[3px] uppercase text-stone-400 dark:text-zinc-500 px-11 pt-6 pb-2.5 max-sm:px-6">
        Experience&nbsp;
        <span className="text-[9px] tracking-[1px] normal-case">· click to expand</span>
      </div>
      <div className="px-11 pb-8 max-sm:px-6 space-y-6">
        {experiences.map((exp, i) => {
          const isOpen = openIdx === i;
          return (
            <div
              key={i}
              onClick={() => toggle(i)}
              className={`border-l-[1.5px] pl-4.5 cursor-pointer transition-colors duration-200 ${
                isOpen
                  ? "border-stone-500 dark:border-zinc-400"
                  : "border-stone-300 dark:border-zinc-600 hover:border-stone-400 dark:hover:border-zinc-500"
              }`}
            >
              <div className="flex justify-between items-start gap-4">
                <div>
                  <div className="text-base font-semibold text-stone-900 dark:text-zinc-50 flex items-center gap-1.5">
                    {exp.role}
                    {exp.type && (
                      <span className="text-xs text-stone-500 dark:text-zinc-400 font-normal">
                        ({exp.type})
                      </span>
                    )}
                    <span
                      className={`font-mono text-sm text-stone-400 dark:text-zinc-500 inline-block transition-transform duration-200 ${
                        isOpen ? "rotate-90" : ""
                      }`}
                    >
                      ›
                    </span>
                  </div>
                  <div className="font-mono text-sm text-stone-500 dark:text-zinc-400 mt-0.5">
                    {exp.company}
                  </div>
                </div>
                <div className="flex gap-2 items-center shrink-0 flex-wrap justify-end">
                  {exp.badge && (
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-900/60 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30">
                      {exp.badge}
                    </span>
                  )}
                  <span className="font-mono text-sm text-stone-400 dark:text-zinc-500">
                    {exp.date}
                  </span>
                </div>
              </div>

              {/* Hint */}
              <div
                className={`font-mono text-[10px] text-stone-400 dark:text-zinc-600 mt-0.5 transition-all duration-200 overflow-hidden ${
                  isOpen ? "opacity-0 h-0" : "opacity-100"
                }`}
              >
                click to expand
              </div>

              {/* Body */}
              <div
                className={`overflow-hidden transition-all duration-400 ${
                  isOpen ? "max-h-[500px] opacity-100 mt-3" : "max-h-0 opacity-0"
                }`}
                style={{ transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease" }}
              >
                <ul className="space-y-2">
                  {exp.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="text-sm text-stone-600 dark:text-zinc-300 leading-[1.7] pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-stone-400 dark:before:text-zinc-500"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}