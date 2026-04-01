const education = [
  {
    degree: "BSc Software Engineering",
    institution: "COMSATS University Islamabad",
    period: "2021 – 2025",
    location: "Islamabad, Pakistan",
    note: "Graduated June 2025",
    primary: true,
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
    <div className="border-b border-stone-100 dark:border-zinc-800 animate-fadeUp [animation-delay:310ms]">
      <div className="font-mono text-[9.5px] tracking-[3px] uppercase text-stone-300 dark:text-zinc-600 px-11 pt-6 pb-2.5 max-sm:px-6">
        Education
      </div>

      <div className="px-11 pb-8 max-sm:px-6">

        {/* Primary — BS degree */}
        <div className="mb-6">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <div>
              <div className="text-[14.5px] font-medium text-stone-800 dark:text-zinc-100">
                {education[0].degree}
              </div>
              <div className="text-[13px] text-stone-500 dark:text-zinc-400 mt-0.5">
                {education[0].institution}
                <span className="text-stone-300 dark:text-zinc-600 mx-1.5">·</span>
                {education[0].location}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-mono text-[10.5px] text-stone-300 dark:text-zinc-600">
                {education[0].period}
              </div>
              <div className="font-mono text-[10px] text-emerald-500 dark:text-emerald-500 mt-0.5">
                {education[0].note}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-stone-100 dark:border-zinc-800 mb-4" />

        {/* Secondary entries */}
        <div className="space-y-2.5">
          {education.slice(1).map((entry) => (
            <div
              key={entry.institution}
              className="flex items-baseline justify-between gap-4 flex-wrap"
            >
              <div>
                <span className="text-[12.5px] text-stone-400 dark:text-zinc-500">
                  {entry.degree}
                </span>
                <span className="text-stone-300 dark:text-zinc-700 mx-1.5">·</span>
                <span className="font-mono text-[11px] text-stone-300 dark:text-zinc-600">
                  {entry.institution}
                </span>
                {entry.location && (
                  <>
                    <span className="text-stone-300 dark:text-zinc-700 mx-1.5">·</span>
                    <span className="font-mono text-[11px] text-stone-300 dark:text-zinc-700">
                      {entry.location}
                    </span>
                  </>
                )}
              </div>
              <div className="font-mono text-[10.5px] text-stone-300 dark:text-zinc-700 shrink-0">
                {entry.period}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
