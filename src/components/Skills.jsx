const groups = [
  {
    label: "Frontend",
    skills: [
      { name: "React", icon: "react" },
      { name: "React Native", icon: "react" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Redux", icon: "redux" },
      { name: "HTML", icon: "html5" },
      { name: "CSS", icon: "css" },
      { name: "Tailwind", icon: "tailwindcss" },
    ],
  },
  {
    label: "Backend",
    skills: [
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Python", icon: "python" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "SQL", icon: null },
      { name: "REST APIs", icon: null },
    ],
  },
  {
    label: "Tooling",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
    ],
  },
  {
    label: "Expanding",
    skills: [
      { name: "Docker", icon: "docker" },
      { name: "CI/CD", icon: null },
      { name: "AWS", icon: "amazonaws" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "LangChain", icon: "langchain" },
      { name: "pgvector", icon: null },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Pydantic", icon: "pydantic" },
    ],
    muted: true,
  },
];

function SkillChip({ name, icon, muted }) {
  return (
    <div
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-mono transition-colors duration-150
        ${muted
          ? "border-stone-200 dark:border-zinc-700 text-stone-400 dark:text-zinc-500 bg-transparent hover:border-stone-300 dark:hover:border-zinc-600 hover:text-stone-500 dark:hover:text-zinc-400"
          : "border-stone-300 dark:border-zinc-600 text-stone-600 dark:text-zinc-300 bg-white dark:bg-zinc-900 hover:border-stone-400 dark:hover:border-zinc-500 hover:text-stone-900 dark:hover:text-zinc-100"
        }`}
    >
      {icon ? (
        <img
          src={`https://cdn.simpleicons.org/${icon}`}
          alt={name}
          className={`w-3.5 h-3.5 shrink-0 ${muted ? "opacity-30" : "opacity-70 dark:invert"}`}
        />
      ) : (
        <span className={`w-3.5 h-3.5 shrink-0 flex items-center justify-center text-[8px] leading-none ${muted ? "text-stone-400 dark:text-zinc-600" : "text-stone-400 dark:text-zinc-500"}`}>
          ◆
        </span>
      )}
      {name}
    </div>
  );
}

export default function Skills() {
  return (
    <div className="border-b border-stone-200 dark:border-zinc-700 animate-fadeUp [animation-delay:280ms]">
      <div className="font-mono text-xl tracking-[3px] uppercase text-stone-400 dark:text-zinc-500 px-11 pt-6 pb-2.5 max-sm:px-6">
        Skills
      </div>

      <div className="px-11 pb-8 max-sm:px-6 space-y-4">
        {groups.map((group) => (
          <div key={group.label} className="flex gap-4 items-start max-sm:flex-col max-sm:gap-2">

            {/* Category label */}
            <div className="w-20 shrink-0 font-mono text-[10px] tracking-[2px] uppercase text-stone-400 dark:text-zinc-500 pt-2">
              {group.label}
            </div>

            {/* Chips */}
            <div className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <SkillChip
                  key={skill.name}
                  name={skill.name}
                  icon={skill.icon}
                  muted={group.muted}
                />
              ))}
            </div>

          </div>
        ))}

        {/* Legend */}
        <div className="flex items-center gap-4 pt-1 font-mono text-[10px] tracking-[1.5px] uppercase text-stone-400 dark:text-zinc-500">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-sm border border-stone-300 dark:border-zinc-600 bg-white dark:bg-zinc-900" />
            Proficient
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-sm border border-stone-200 dark:border-zinc-700" />
            Expanding
          </span>
        </div>
      </div>
    </div>
  );
}