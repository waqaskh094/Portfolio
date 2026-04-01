import { useEffect, useRef } from "react";

const segments = [
  { text: "Software Engineer with a ", bold: false },
  { text: "BSc from COMSATS Islamabad", bold: true },
  { text: " and hands-on production experience building full-stack systems from scratch. Currently the ", bold: false },
  { text: "sole technical person", bold: true },
  { text: " at Shad Consultant Inc., shipping real tools with measurable business impact. I build things that work — and learn by building, not watching.", bold: false },
];

const SPEED = 28; // ms per character

export default function About() {
  const paraRef = useRef(null);

  useEffect(() => {
    const para = paraRef.current;
    if (!para) return;
    para.innerHTML = "";

    // Build one span/strong per segment
    const spanEls = segments.map(({ text, bold }) => {
      const el = document.createElement(bold ? "strong" : "span");
      el.textContent = "";
      para.appendChild(el);
      return { el, text, pos: 0 };
    });

    let segIdx = 0;

    const tick = setInterval(() => {
      if (segIdx >= spanEls.length) { clearInterval(tick); return; }
      const seg = spanEls[segIdx];
      seg.el.textContent += seg.text[seg.pos];
      seg.pos++;
      if (seg.pos >= seg.text.length) segIdx++;
    }, SPEED);

    return () => clearInterval(tick);
  }, []);

  return (
    <div className="border-b border-stone-100 dark:border-zinc-800 animate-fadeUp [animation-delay:70ms]">
      <div className="font-mono text-[9.5px] tracking-[3px] uppercase text-stone-300 dark:text-zinc-600 px-11 pt-6 pb-2.5 max-sm:px-6">
        About
      </div>
      <div className="px-11 pb-8 max-sm:px-6">
        <p
          ref={paraRef}
          className="text-sm text-stone-500 dark:text-zinc-400 leading-[1.8] max-w-[620px] [&_strong]:text-stone-800 [&_strong]:dark:text-zinc-200 [&_strong]:font-medium"
        />
      </div>
    </div>
  );
}