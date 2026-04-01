export default function Footer() {
  return (
    <div className="px-11 py-4 flex justify-between items-center flex-wrap gap-2 max-sm:px-6 animate-fadeUp [animation-delay:350ms]">
      <span className="font-mono text-[10px] tracking-[0.5px] text-stone-300 dark:text-zinc-600">
        Waqas Khalid &nbsp;·&nbsp; Last updated 2025 &nbsp;·&nbsp; Greater Toronto Area
      </span>
      <button
        onClick={() => window.print()}
        className="font-mono text-[11px] text-stone-400 dark:text-zinc-500 bg-transparent border border-stone-200 dark:border-zinc-700 px-3.5 py-1.5 rounded tracking-[0.5px] hover:bg-stone-50 dark:hover:bg-zinc-800 hover:border-stone-300 dark:hover:border-zinc-600 hover:text-stone-600 dark:hover:text-zinc-300 transition-all duration-150"
      >
        ↓ Download PDF
      </button>
    </div>
  );
}
