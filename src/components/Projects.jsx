import { useState } from "react";

const projects = [
  {
    name: "MBM Website Redesign",
    tags: ["React", "Vite", "Tailwind", "React Router"],
    description:
      "Full marketing site for a steel ERP product — rebuilt from static HTML to a React SPA. Includes crossfade hero slideshow, custom WindowFrame component, frosted-glass contact form, and responsive zigzag layout. Live client deployment.",
    links: [
      { label: "↗ Live", href: "#" },
      { label: "⌥ GitHub", href: "https://github.com/waqaskh094" },
    ],
  },
  {
    name: "RAG Resume Screener",
    tags: ["Python", "LangChain", "pgvector", "Claude API"],
    description:
      "Retrieval-augmented system that ingests unstructured resume files and lets recruiters query candidates in plain English. Built for a real recruitment agency. Covers ingestion pipeline, vector storage, and natural language query interface.",
    links: [{ label: "⌥ GitHub", href: "https://github.com/waqaskh094" }],
  },
  {
    name: "LearnXcellence",
    tags: ["React", "Node.js", "Python/Flask", "AI/ML"],
    description:
      "Sophisticated e-learning platform with AI-powered proctoring — real-time webcam analysis for violations, custom-trained liveness detection to prevent identity spoofing, AI content generation for quizzes, and a cheating probability score system. Three-tier decoupled architecture.",
    links: [
      { label: "↗ Live", href: "#" },
      { label: "⌥ GitHub", href: "https://github.com/waqaskh094" },
    ],
  },
  {
    name: "Subscription Tracker API",
    tags: ["Node.js", "Express", "MongoDB", "Arcjet", "Upstash"],
    description:
      "Production-ready subscription management API with JWT authentication, advanced rate limiting and bot protection via Arcjet, automated email reminders via Upstash workflows, global error handling, and MongoDB/Mongoose data modeling.",
    links: [{ label: "⌥ GitHub", href: "https://github.com/waqaskh094" }],
  },
];

export default function Projects() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggle = (i) => setOpenIdx(openIdx === i ? null : i);

  return (
    <div className="border-b border-stone-100 dark:border-zinc-800 animate-fadeUp [animation-delay:210ms]">
      <div className="font-mono text-[9.5px] tracking-[3px] uppercase text-stone-300 dark:text-zinc-600 px-11 pt-6 pb-2.5 max-sm:px-6">
        Projects&nbsp;
        <span className="text-[8.5px] tracking-[1px] normal-case">· click to expand</span>
      </div>
      <div className="px-11 pb-8 max-sm:px-6">
        <div className="grid grid-cols-2 gap-2.5 max-sm:grid-cols-1">
          {projects.map((proj, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={i}
                onClick={() => toggle(i)}
                className={`border rounded-md p-4 cursor-pointer transition-all duration-200 bg-white dark:bg-zinc-900 ${
                  isOpen
                    ? "border-stone-300 dark:border-zinc-600"
                    : "border-stone-200 dark:border-zinc-800 hover:border-stone-300 dark:hover:border-zinc-700 hover:-translate-y-px"
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <div className="text-[13.5px] font-medium text-stone-800 dark:text-zinc-100 leading-tight">
                    {proj.name}
                  </div>
                  <span
                    className={`font-mono text-[11px] text-stone-300 dark:text-zinc-600 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-90" : ""
                    }`}
                  >
                    ›
                  </span>
                </div>

                <div className="flex flex-wrap gap-1 mt-2">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[9.5px] px-1.5 py-0.5 rounded bg-stone-50 dark:bg-zinc-800 text-stone-400 dark:text-zinc-500 border border-stone-200 dark:border-zinc-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Detail */}
                <div
                  className="overflow-hidden"
                  style={{
                    maxHeight: isOpen ? "300px" : "0",
                    opacity: isOpen ? 1 : 0,
                    transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease",
                  }}
                >
                  <p className="text-[12.5px] text-stone-500 dark:text-zinc-400 leading-[1.65] mt-2.5">
                    {proj.description}
                  </p>
                  <div className="flex gap-2 mt-2.5" onClick={(e) => e.stopPropagation()}>
                    {proj.links.map(({ label, href }) => (
                      <a
                        key={label}
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="font-mono text-[10.5px] text-stone-400 dark:text-zinc-500 border border-stone-200 dark:border-zinc-700 px-2.5 py-1 rounded hover:border-stone-400 dark:hover:border-zinc-500 hover:text-stone-700 dark:hover:text-zinc-200 transition-all duration-150"
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
