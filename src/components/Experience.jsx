import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Sparkles } from 'lucide-react';
import { experience } from '../data/portfolioData';

const timelineVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: (index) => ({
    opacity: 0,
    x: index % 2 === 0 ? -50 : 50,
    y: 20
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 15
    }
  }
};

const Experience = () => {
  return (
    <section 
      id="experience" 
      className="relative py-24 px-6 md:px-12 overflow-hidden bg-slate-50/50 dark:bg-transparent"
    >
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 text-sm font-semibold tracking-wider text-primary-500 dark:text-primary-400 uppercase mb-3"
          >
            <Sparkles className="w-4 h-4" /> Career Path
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sora font-bold text-3xl md:text-4xl text-slate-900 dark:text-white"
          >
            Professional Experience
          </motion.h2>
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Central Line (hidden on mobile, centered on desktop) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary-500 via-[#8b5cf6] to-[#22d3ee] transform md:-translate-x-1/2 opacity-30 dark:opacity-20" />

          {/* Timeline Items */}
          <motion.div
            variants={timelineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            {experience.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div key={idx} className="relative flex flex-col md:flex-row items-stretch md:justify-between w-full">
                  
                  {/* Glowing Node Dot */}
                  <div className="absolute left-4 md:left-1/2 top-6 w-8 h-8 rounded-full border-4 border-white dark:border-dark-bg bg-primary-500 shadow-lg shadow-primary-500/50 transform -translate-x-1/2 z-20 flex items-center justify-center">
                    <Briefcase className="w-3.5 h-3.5 text-white" />
                  </div>

                  {/* Left Side spacer/content */}
                  <div className={`w-full md:w-[calc(50%-2rem)] ml-12 md:ml-0 ${isEven ? 'md:order-1' : 'md:order-3 md:text-right'}`}>
                    {/* Empty for spacing on desktop, hidden on mobile */}
                  </div>

                  {/* Card Content Column */}
                  <motion.div
                    custom={idx}
                    variants={cardVariants}
                    className={`w-full md:w-[calc(50%-2rem)] ml-12 md:ml-0 ${isEven ? 'md:order-3' : 'md:order-1'}`}
                  >
                    <div className="p-6 md:p-8 rounded-2xl bg-white/60 dark:bg-dark-card border border-light-border dark:border-dark-border backdrop-blur-md shadow-xl hover:border-primary-500/20 transition-all duration-300">
                      {/* Meta Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary-500/10 text-primary-500 dark:text-primary-400 border border-primary-500/20">
                          <Calendar className="w-3 h-3" /> {exp.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                          <MapPin className="w-3.5 h-3.5" /> {exp.location}
                        </span>
                      </div>

                      {/* Job Title & Company */}
                      <h3 className="font-sora font-bold text-xl text-slate-800 dark:text-white mb-1">
                        {exp.role}
                      </h3>
                      <h4 className="font-medium text-primary-500 dark:text-primary-400 mb-6">
                        {exp.company}
                      </h4>

                      {/* Responsibilities List */}
                      <ul className="space-y-3">
                        {exp.responsibilities.map((resp, respIdx) => (
                          <li key={respIdx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
