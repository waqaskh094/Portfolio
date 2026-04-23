import { useState, useEffect } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education"
import Skills from "./components/Skills";
import Footer from "./components/Footer";

export default function App() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-stone-50 dark:bg-zinc-950 transition-colors duration-300">
        <div className="max-w-4xl mx-auto py-8 px-5 pb-16">
          {/* Theme toggle */}
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setDark(!dark)}
              className="font-mono text-[10px] tracking-widest uppercase px-3 py-1.5 rounded border border-stone-300 dark:border-zinc-700 text-stone-400 dark:text-zinc-500 hover:text-stone-600 dark:hover:text-zinc-300 hover:border-stone-400 dark:hover:border-zinc-500 transition-all duration-150"
            >
              {dark ? "☀ Light" : "☾ Dark"}
            </button>
          </div>

          {/* Paper card */}
          <div className="bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm dark:shadow-zinc-950/50">
            <Header />
            <About />
            <Experience />
            <Projects />
            <Education />
            <Skills />
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}
