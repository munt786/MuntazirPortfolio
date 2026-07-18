import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const consoleLines = [
  "npm install muntazir-portfolio",
  "loading MERN stack environment...",
  "initializing Ruby on Rails core...",
  "establishing PostgreSQL database client...",
  "compiling assets successfully.",
  "system ready."
];

const Loader = ({ finishLoading }) => {
  const [lineIdx, setLineIdx] = useState(0);
  const [displayedLines, setDisplayedLines] = useState([]);
  const [progress, setProgress] = useState(0);

  // Terminal log simulation
  useEffect(() => {
    if (lineIdx < consoleLines.length) {
      const interval = setTimeout(() => {
        setDisplayedLines((prev) => [...prev, consoleLines[lineIdx]]);
        setLineIdx((prev) => prev + 1);
      }, 350);
      return () => clearTimeout(interval);
    }
  }, [lineIdx]);

  // Loading progress bar simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          // Small pause before fading out loader
          setTimeout(finishLoading, 600);
          return 100;
        }
        const diff = Math.random() * 15;
        return Math.min(prev + diff, 100);
      });
    }, 150);

    return () => clearInterval(timer);
  }, [finishLoading]);

  return (
    <div className="fixed inset-0 w-full h-full bg-[#030712] z-[100] flex flex-col justify-center items-center px-6">
      <div className="w-full max-w-md flex flex-col gap-6 text-left">
        {/* Mock Terminal Window */}
        <div className="rounded-xl bg-[#090d16] border border-white/5 shadow-2xl p-5 md:p-6 font-mono text-xs md:text-sm">
          {/* Header controls */}
          <div className="flex gap-1.5 mb-4 opacity-50">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
          </div>

          {/* Console Output */}
          <div className="space-y-2 min-h-[140px] text-slate-400">
            {displayedLines.map((line, idx) => (
              <div key={idx} className="flex gap-2">
                <span className="text-primary-500 select-none">&gt;</span>
                <span className={idx === consoleLines.length - 1 ? "text-emerald-400 font-bold" : ""}>
                  {line}
                </span>
              </div>
            ))}
            {lineIdx < consoleLines.length && (
              <div className="inline-block w-2 h-4 bg-primary-500 animate-pulse ml-2" />
            )}
          </div>
        </div>

        {/* Progress indicator */}
        <div className="w-full space-y-2">
          <div className="flex justify-between items-center text-xs font-mono text-slate-500 font-semibold uppercase tracking-wider">
            <span>Configuring Portfolio</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary-500 to-[#22d3ee] rounded-full transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;
