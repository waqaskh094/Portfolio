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
    <div className="mb-3.5" ref={ref}>
      <div className="flex justify-between mb-1.5">
        <span className="text-[13px] text-stone-700 dark:text-zinc-200">{name}</span>
        <span className="font-mono text-[10.5px] text-stone-300 dark:text-zinc-600">{pct}%</span>
      </div>
      <div
        key={key}
        onClick={reanimate}
        className="h-[2.5px] bg-stone-100 dark:bg-zinc-800 rounded cursor-pointer overflow-hidden group"
      >
        <div
          className="h-full rounded bg-stone-400 dark:bg-zinc-500 group-hover:bg-stone-600 dark:group-hover:bg-zinc-300 transition-colors duration-150"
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
    <div className="grid grid-cols-2 border-b border-stone-100 dark:border-zinc-800 max-sm:grid-cols-1 animate-fadeUp [animation-delay:280ms]">
      {/* Skills */}
      <div className="border-r border-stone-100 dark:border-zinc-800 max-sm:border-r-0 max-sm:border-b">
        <div className="font-mono text-[9.5px] tracking-[3px] uppercase text-stone-300 dark:text-zinc-600 px-11 pt-6 pb-2.5 max-sm:px-6">
          Skills
        </div>
        <div className="px-11 pr-7 pb-8 max-sm:px-6">
          {skills.map((s) => (
            <SkillBar key={s.name} name={s.name} pct={s.pct} />
          ))}
          <div className="font-mono text-[9.5px] text-stone-300 dark:text-zinc-700 mt-2.5">
            click any bar to replay
          </div>
        </div>
      </div>

      {/* Education */}
      <div>
        <div className="font-mono text-[9.5px] tracking-[3px] uppercase text-stone-300 dark:text-zinc-600 px-7 pt-6 pb-2.5 max-sm:px-6">
          Education
        </div>
        <div className="px-7 pr-11 pb-8 max-sm:px-6">
          <div className="mb-5">
            <div className="text-[13.5px] font-medium text-stone-800 dark:text-zinc-100">
              BSc Software Engineering
            </div>
            <div className="text-[12.5px] text-stone-500 dark:text-zinc-400 mt-0.5">
              COMSATS University Islamabad
            </div>
            <div className="font-mono text-[10.5px] text-stone-300 dark:text-zinc-600 mt-0.5">
              Graduated June 2025
            </div>
          </div>

          <div className="mb-5">
            <div className="text-[13px] text-stone-500 dark:text-zinc-400">
              Exploring postgraduate programs in Canada
            </div>
            <div className="font-mono text-[10.5px] text-stone-300 dark:text-zinc-600 mt-1">
              GTA · 2025–2026
            </div>
          </div>

          <div className="font-mono text-[9.5px] tracking-[2px] uppercase text-stone-300 dark:text-zinc-600 mb-1.5 mt-5">
            Currently building with
          </div>
          <div className="flex flex-wrap gap-1.5">
            {learningTags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[9.5px] px-1.5 py-0.5 rounded bg-stone-50 dark:bg-zinc-800 text-stone-400 dark:text-zinc-500 border border-stone-200 dark:border-zinc-700"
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
