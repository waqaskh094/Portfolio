const education = [
  {
    degree: "Applied A.I. Solutions Development",
    institution: "George Brown College — Casa Loma Campus",
    period: "May 2026 – May 2027",
    location: "Toronto, ON",
    note: "Postgraduate Certificate",
    primary: true,
    accent: "blue",
  },
  {
    degree: "BSc Software Engineering",
    institution: "COMSATS University Islamabad",
    period: "2021 – 2025",
    location: "Islamabad, Pakistan",
    note: "Graduated June 2025",
    primary: true,
    accent: "emerald",
  },
  {
    degree: "Secondary & Higher Secondary",
    institution: "Cadet College Palandri",
    period: "2014 – 2018",
    location: "AJK, Pakistan",
    note: null,
    primary: false,
  },
  {
    degree: "Web Developer Bootcamp",
    institution: "Udemy",
    period: "2024",
    location: null,
    note: "Completion certificate",
    primary: false,
  },
];

export default function Education() {
  return (
    <div className="border-b border-stone-200 dark:border-zinc-700 animate-fadeUp [animation-delay:310ms]">
      <div className="font-mono text-xl tracking-[3px] uppercase text-stone-400 dark:text-zinc-500 px-11 pt-6 pb-2.5 max-sm:px-6">
        Education
      </div>

      <div className="px-11 pb-8 max-sm:px-6 space-y-5">

        {/* Primary entries */}
        {education.filter((e) => e.primary).map((entry) => (
          <div key={entry.institution}>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="text-base font-semibold text-stone-900 dark:text-zinc-50">
                  {entry.degree}
                </div>
                <div className="text-sm text-stone-500 dark:text-zinc-400 mt-0.5">
                  {entry.institution}
                  <span className="text-stone-300 dark:text-zinc-600 mx-1.5">·</span>
                  {entry.location}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono text-xs text-stone-400 dark:text-zinc-500">
                  {entry.period}
                </div>
                {entry.note && (
                  <div className={`font-mono text-[11px] mt-0.5 ${
                    entry.accent === "blue"
                      ? "text-sky-500 dark:text-sky-400"
                      : "text-emerald-600 dark:text-emerald-400"
                  }`}>
                    {entry.note}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Divider */}
        <div className="border-t border-stone-200 dark:border-zinc-700" />

        {/* Secondary entries */}
        <div className="space-y-3">
          {education.filter((e) => !e.primary).map((entry) => (
            <div
              key={entry.institution}
              className="flex items-baseline justify-between gap-4 flex-wrap"
            >
              <div>
                <span className="text-sm text-stone-600 dark:text-zinc-300">
                  {entry.degree}
                </span>
                <span className="text-stone-300 dark:text-zinc-600 mx-1.5">·</span>
                <span className="font-mono text-xs text-stone-500 dark:text-zinc-400">
                  {entry.institution}
                </span>
                {entry.location && (
                  <>
                    <span className="text-stone-300 dark:text-zinc-600 mx-1.5">·</span>
                    <span className="font-mono text-xs text-stone-400 dark:text-zinc-500">
                      {entry.location}
                    </span>
                  </>
                )}
              </div>
              <div className="font-mono text-sm text-stone-400 dark:text-zinc-500 shrink-0">
                {entry.period}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}