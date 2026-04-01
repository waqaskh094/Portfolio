import { useEffect, useRef } from "react";

const CONTACTS = [
  { label: "waqaskh094@gmail.com", href: "mailto:waqaskh094@gmail.com" },
  { label: "github.com/waqaskh094", href: "https://github.com/waqaskh094" },
  { label: "linkedin.com/in/waqaskh094", href: "https://www.linkedin.com/in/waqaskh094/" },
  { label: "yourportfolio.com", href: "#" },
];

const SUBTITLE = "Software Engineer · Full-Stack · Mississuaga, ON + Remote";
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789·+";

export default function Header() {
  const nameRef = useRef(null);
  const subtitleRef = useRef(null);
  const pillRef = useRef(null);
  const contactsRef = useRef(null);

  useEffect(() => {
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    // ① Name — letters stagger up
    const nameEl = nameRef.current;
    nameEl.innerHTML = "";
    "Waqas Khalid".split("").forEach((ch, i) => {
      const span = document.createElement("span");
      span.style.cssText = `
        display: inline-block;
        opacity: 0;
        transform: translateY(14px);
        animation: headerLetterUp 0.4s ease forwards;
        animation-delay: ${i * 42}ms;
      `;
      span.textContent = ch === " " ? "\u00a0" : ch;
      nameEl.appendChild(span);
    });

    // ② Subtitle — scramble decode, starts at 520ms
    later(() => {
      const el = subtitleRef.current;
      const total = SUBTITLE.length;
      const totalFrames = Math.floor(total * 2.2);
      let frame = 0;
      const resolved = Array(total).fill(null);

      const interval = setInterval(() => {
        frame++;
        const revealUpTo = Math.floor((frame / totalFrames) * total);
        for (let i = 0; i < revealUpTo; i++) resolved[i] = SUBTITLE[i];

        let display = "";
        for (let i = 0; i < total; i++) {
          if (resolved[i] !== null) display += resolved[i];
          else if (SUBTITLE[i] === " ") display += " ";
          else display += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
        el.textContent = display;

        if (frame >= totalFrames) {
          el.textContent = SUBTITLE;
          clearInterval(interval);
        }
      }, 30);

      timers.push(interval);
    }, 520);

    // ③ Contact links — slide in from right, staggered
    later(() => {
      const items = contactsRef.current?.querySelectorAll("a");
      items?.forEach((el, i) => {
        el.style.cssText += `
          animation: headerSlideRight 0.35s ease forwards;
          animation-delay: ${i * 90}ms;
        `;
      });
    }, 480);

    // ④ Status pill — spring bounce in at 1050ms
    later(() => {
      const pill = pillRef.current;
      if (pill) {
        pill.style.opacity = "1";
        pill.style.transform = "scale(1)";
      }
    }, 1050);

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      {/* Keyframes injected once */}
      <style>{`
        @keyframes headerLetterUp {
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes headerSlideRight {
          from { opacity: 0; transform: translateX(10px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      <div className="px-11 pt-11 pb-8 border-b border-stone-100 dark:border-zinc-800">
        <div className="grid grid-cols-[1fr_auto] gap-6 items-start max-sm:grid-cols-1">

          {/* Left */}
          <div>
            <h1
              ref={nameRef}
              className="text-5xl font-bold tracking-tight leading-[1.05] text-stone-900 dark:text-zinc-50"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            />

            <div
              ref={subtitleRef}
              className="font-mono text-[11px] tracking-[2.5px] uppercase text-stone-400 dark:text-zinc-500 mt-2 min-h-[1.2em]"
            />

            <div
              ref={pillRef}
              className="inline-flex items-center gap-2 mt-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-mono text-[11.5px] font-medium px-3 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-900/60"
              style={{
                opacity: 0,
                transform: "scale(0.85)",
                transition: "opacity 0.35s ease, transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Open to work · Actively applying
            </div>
          </div>

          {/* Right */}
          <div
            ref={contactsRef}
            className="flex flex-col items-end gap-1.5 pt-1 max-sm:items-start max-sm:mt-4"
          >
            {CONTACTS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="font-mono text-[11px] text-stone-400 dark:text-zinc-500 flex items-center gap-1.5 hover:text-stone-700 dark:hover:text-zinc-200 transition-colors duration-150"
                style={{ opacity: 0 }}
              >
                <span className="w-0.75 h-0.75 rounded-full bg-stone-300 dark:bg-zinc-600 shrink-0" />
                {label}
              </a>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}