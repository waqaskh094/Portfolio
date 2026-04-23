import { useEffect, useRef, useState } from "react";

const skills = [
  { name: "JavaScript / ES6+", pct: 90 },
  { name: "React & React Native", pct: 85 },
  { name: "Node.js / Express", pct: 82 },
  { name: "Tailwind & CSS", pct: 85 },
  { name: "MongoDB / PostgreSQL", pct: 75 },
  { name: "Python", pct: 68 },
  { name: "REST APIs / Git", pct: 88 },
  { name: "Docker / LangChain", pct: 55 },
];

const learningTags = ["RAG / LLMs", "LangChain", "pgvector", "Docker", "TypeScript", "Arcjet", "Upstash"];

function SkillBar({ name, pct }) {
  const [width, setWidth] = useState(0);
  const [key, setKey] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(pct), 100);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [pct]);

  const reanimate = () => {
    setWidth(0);
    setKey((k) => k + 1);
    setTimeout(() => setWidth(pct), 50);
  };

  return (
    <div className="mb-4" ref={ref}>
      <div className="flex justify-between mb-1.5">
        <span className="text-sm text-stone-700 dark:text-zinc-200">{name}</span>
        <span className="font-mono text-xs text-stone-400 dark:text-zinc-500">{pct}%</span>
      </div>
      <div
        key={key}
        onClick={reanimate}
        className="h-[3px] bg-stone-200 dark:bg-zinc-700 rounded cursor-pointer overflow-hidden group"
      >
        <div
          className="h-full rounded bg-stone-500 dark:bg-zinc-400 group-hover:bg-stone-700 dark:group-hover:bg-zinc-200 transition-colors duration-150"
          style={{
            width: `${width}%`,
            transition: "width 0.9s cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        />
      </div>
    </div>
  );
}

export default function SkillsEducation() {
  return (
    <div className="grid grid-cols-2 border-b border-stone-200 dark:border-zinc-700 max-sm:grid-cols-1 animate-fadeUp [animation-delay:280ms]">
      {/* Skills */}
      <div className="border-r border-stone-200 dark:border-zinc-700 max-sm:border-r-0 max-sm:border-b">
        <div className="font-mono text-[10px] tracking-[3px] uppercase text-stone-400 dark:text-zinc-500 px-11 pt-6 pb-2.5 max-sm:px-6">
          Skills
        </div>
        <div className="px-11 pr-7 pb-8 max-sm:px-6">
          {skills.map((s) => (
            <SkillBar key={s.name} name={s.name} pct={s.pct} />
          ))}
          <div className="font-mono text-[10px] text-stone-400 dark:text-zinc-500 mt-2.5">
            click any bar to replay
          </div>
        </div>
      </div>

      {/* Education */}
      <div>
        <div className="font-mono text-[10px] tracking-[3px] uppercase text-stone-400 dark:text-zinc-500 px-7 pt-6 pb-2.5 max-sm:px-6">
          Education
        </div>
        <div className="px-7 pr-11 pb-8 max-sm:px-6">
          <div className="mb-5">
            <div className="text-base font-semibold text-stone-900 dark:text-zinc-50">
              Applied A.I. Solutions Development
            </div>
            <div className="text-sm text-stone-500 dark:text-zinc-400 mt-0.5">
              George Brown College — Casa Loma Campus
            </div>
            <div className="font-mono text-xs text-sky-500 dark:text-sky-400 mt-0.5">
              Postgraduate Certificate · May 2026 – May 2027
            </div>
          </div>

          <div className="mb-5">
            <div className="text-base font-semibold text-stone-900 dark:text-zinc-50">
              BSc Software Engineering
            </div>
            <div className="text-sm text-stone-500 dark:text-zinc-400 mt-0.5">
              COMSATS University Islamabad
            </div>
            <div className="font-mono text-xs text-emerald-600 dark:text-emerald-400 mt-0.5">
              Graduated June 2025
            </div>
          </div>

          <div className="font-mono text-[10px] tracking-[2px] uppercase text-stone-400 dark:text-zinc-500 mb-2 mt-5">
            Currently building with
          </div>
          <div className="flex flex-wrap gap-1.5">
            {learningTags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs px-2 py-0.5 rounded bg-stone-50 dark:bg-zinc-800 text-stone-600 dark:text-zinc-300 border border-stone-300 dark:border-zinc-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}