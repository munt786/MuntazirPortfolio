import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, Mail, Code, Terminal, FileCode2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { FaReact, FaNodeJs, FaJs } from 'react-icons/fa';
import { SiRubyonrails, SiPostgresql, SiMongodb } from 'react-icons/si';

const titles = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Ruby on Rails Developer",
  "Backend Developer",
  "Frontend Developer",
];

const Hero = () => {
  const [titleIdx, setTitleIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState('rails'); // 'rails' or 'mern'

  // Typewriter effect
  useEffect(() => {
    let timer;
    const fullText = titles[titleIdx];
    const typingSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && currentText === fullText) {
      // Pause before deleting
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setTitleIdx((prev) => (prev + 1) % titles.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText(
          isDeleting
            ? fullText.substring(0, currentText.length - 1)
            : fullText.substring(0, currentText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIdx]);

  // Code snippets for the editor mockup
  const codeSnippets = {
    rails: `class Developer < ApplicationRecord
  has_many :skills
  has_many :projects

  def profile
    {
      name: "${personalInfo.name}",
      role: "Full Stack Developer",
      stack: [:Ruby_on_Rails, :PostgreSQL, :MERN],
      status: "Building scalable web apps"
    }
  end

  def passionate_about?
    true
  end
end`,
    mern: `const developer = {
  name: "${personalInfo.name}",
  stack: ["MongoDB", "Express", "React", "Node"],
  location: "${personalInfo.location}",
  status: "FullStack_Active",
  
  createApp: async (req, res) => {
    const app = await App.build({
      cleanCode: true,
      performant: true,
      responsive: true
    });
    return res.status(201).json(app);
  }
};`
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      window.scrollTo({
        top: contactSection.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  // Tech icons positions and animations
  const floatingTech = [
    { icon: <SiRubyonrails className="text-red-500 w-8 h-8 md:w-11 md:h-11" />, pos: "top-[10%] left-[10%]", anim: "animate-float-slow" },
    { icon: <FaReact className="text-cyan-400 w-8 h-8 md:w-11 md:h-11" />, pos: "top-[20%] right-[10%]", anim: "animate-float-medium" },
    { icon: <FaNodeJs className="text-green-500 w-8 h-8 md:w-10 md:h-10" />, pos: "bottom-[20%] left-[8%]", anim: "animate-float-fast" },
    { icon: <SiPostgresql className="text-blue-400 w-7 h-7 md:w-9 md:h-9" />, pos: "bottom-[25%] right-[15%]", anim: "animate-float-slow" },
    { icon: <SiMongodb className="text-emerald-500 w-7 h-7 md:w-9 md:h-9" />, pos: "top-[55%] left-[2%]", anim: "animate-float-medium" },
    { icon: <FaJs className="text-yellow-400 w-7 h-7 md:w-9 md:h-9" />, pos: "top-[60%] right-[5%]", anim: "animate-float-fast" },
  ];

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden px-6 md:px-12"
    >
      {/* Floating tech background elements */}
      <div className="absolute inset-0 pointer-events-none hidden md:block overflow-hidden">
        {floatingTech.map((item, idx) => (
          <div key={idx} className={`absolute ${item.pos} ${item.anim} opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-300 pointer-events-auto`}>
            <div className="p-3 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xs border border-slate-200/50 dark:border-white/10 shadow-lg shadow-slate-100/50 dark:shadow-black/30 rounded-2xl">
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-500/20 mb-6">
              <Terminal className="w-3.5 h-3.5" /> Welcome to my Portfolio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sora font-extrabold text-[6.5vw] sm:text-4xl md:text-5xl lg:text-6xl text-slate-900 dark:text-white leading-tight"
          >
            Hi, I'm <br className="sm:hidden" />
            <span className="bg-gradient-to-r from-primary-500 via-[#8b5cf6] to-[#22d3ee] text-transparent bg-clip-text block sm:inline">
              {personalInfo.name}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-10 sm:h-12 flex items-center mt-4"
          >
            <span className="text-xl sm:text-2xl md:text-3xl font-bold font-sora text-slate-700 dark:text-slate-200">
              I am a{' '}
              <span className="text-primary-500 dark:text-primary-400 border-r-2 border-primary-500 dark:border-primary-400 pr-1 animate-pulse">
                {currentText}
              </span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed"
          >
            {personalInfo.bio}
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              onClick={handleContactClick}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-primary-500 to-[#8b5cf6] text-white hover:from-primary-600 hover:to-[#7c3aed] transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/20 active:scale-95 cursor-pointer"
            >
              <Mail className="w-5 h-5" /> Contact Me
            </a>
            
            <a
              href="/resume.pdf" // Default location for resume in public directory
              download="Mohammad_Muntazir_Ahmad_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold border border-slate-300 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:border-slate-400 dark:hover:border-slate-700 transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <Download className="w-5 h-5" /> Download Resume
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl font-medium border border-transparent text-primary-500 dark:text-primary-400 hover:text-primary-600 dark:hover:text-primary-300 hover:underline transition-all duration-300 cursor-pointer"
            >
              View Resume <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Right Code Window Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 w-full flex justify-center perspective-[1000px]"
        >
          {/* Glassmorphic VS Code Window Mockup */}
          <div className="w-full max-w-lg rounded-2xl bg-slate-900/80 dark:bg-black/45 border border-white/10 dark:border-white/5 backdrop-blur-md shadow-2xl shadow-black/40 overflow-hidden">
            {/* Header / Window Controls */}
            <div className="flex justify-between items-center px-4 py-3.5 border-b border-white/5 bg-slate-900/50 dark:bg-black/25">
              <div className="flex gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f56]" />
                <div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e]" />
                <div className="w-3.5 h-3.5 rounded-full bg-[#27c93f]" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-primary-400" /> main.js - MuntazirPort
              </span>
              <div className="w-8" /> {/* Spacer */}
            </div>

            {/* Tab selector */}
            <div className="flex bg-slate-950/40 border-b border-white/5">
              <button
                onClick={() => setActiveTab('rails')}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-mono border-r border-white/5 transition-all cursor-pointer ${
                  activeTab === 'rails'
                    ? 'bg-slate-900/80 dark:bg-slate-950/60 text-red-400 border-t-2 border-red-500'
                    : 'text-slate-500 hover:text-slate-350 hover:bg-slate-900/20'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5" /> developer.rb
              </button>
              <button
                onClick={() => setActiveTab('mern')}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-mono border-r border-white/5 transition-all cursor-pointer ${
                  activeTab === 'mern'
                    ? 'bg-slate-900/80 dark:bg-slate-950/60 text-cyan-400 border-t-2 border-cyan-400'
                    : 'text-slate-500 hover:text-slate-350 hover:bg-slate-900/20'
                }`}
              >
                <Code className="w-3.5 h-3.5" /> developer.js
              </button>
            </div>

            {/* Code Body */}
            <div className="p-5 font-mono text-xs md:text-sm text-left overflow-x-auto min-h-[260px] leading-relaxed bg-slate-950/20">
              <pre className="text-slate-300 select-none">
                <code className="block">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      {codeSnippets[activeTab].split('\n').map((line, idx) => {
                        // Very simple mock syntax highlighting
                        let highlightedLine = line;
                        
                        // Keywords: class, def, end, const, async, await, return
                        highlightedLine = highlightedLine
                          .replace(/\b(class|def|end|const|async|await|return|import|export)\b/g, '<span class="text-purple-400">$1</span>')
                          .replace(/\b(has_many|ApplicationRecord|profile|passionate_about\?|createApp)\b/g, '<span class="text-blue-400">$1</span>')
                          .replace(/:(\w+)/g, '<span class="text-orange-400">:$1</span>') // Rails symbols
                          .replace(/(".*?")/g, '<span class="text-green-400">$1</span>') // Strings
                          .replace(/\b(true|false)\b/g, '<span class="text-amber-500">$1</span>'); // Booleans
                          
                        return (
                          <div key={idx} className="table-row">
                            <span className="table-cell text-slate-600 text-right pr-4 select-none w-6">{idx + 1}</span>
                            <span 
                              className="table-cell" 
                              dangerouslySetInnerHTML={{ __html: highlightedLine }}
                            />
                          </div>
                        );
                      })}
                    </motion.div>
                  </AnimatePresence>
                </code>
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
