import React from 'react';
import { FileText, ArrowUp } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative py-12 px-6 md:px-12 border-t border-light-border dark:border-dark-border bg-white/20 dark:bg-[#030712]/20 backdrop-blur-md overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left Side copyright */}
        <div className="text-center md:text-left">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-450">
            Designed & Developed by <span className="text-primary-500 dark:text-primary-400 font-semibold">{personalInfo.name}</span>
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
            © 2026. All rights reserved.
          </p>
        </div>

        {/* Right Side Social links and Scroll-to-top */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          {/* Quick links */}
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-400 dark:text-slate-450 uppercase tracking-wider">
            <a 
              href={personalInfo.socials.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a 
              href={personalInfo.socials.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
            <a 
              href="/resume.pdf" 
              download="Mohammad_Muntazir_Ahmad_Resume.pdf"
              className="flex items-center gap-1 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
            >
              <FileText className="w-4 h-4" /> Resume
            </a>
          </div>

          <div className="hidden sm:block h-5 w-[1px] bg-slate-300 dark:bg-slate-800" />

          {/* Quick Scroll-to-top text/button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-450 hover:text-primary-500 dark:hover:text-primary-400 cursor-pointer uppercase tracking-wider transition-colors"
            aria-label="Back to top"
          >
            Back to Top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
