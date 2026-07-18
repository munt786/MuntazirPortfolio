import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { skills } from '../data/portfolioData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const skillVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
};

const Skills = () => {
  return (
    <section 
      id="skills" 
      className="relative py-24 px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 text-sm font-semibold tracking-wider text-primary-500 dark:text-primary-400 uppercase mb-3"
          >
            <Sparkles className="w-4 h-4" /> Technical Toolkit
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sora font-bold text-3xl md:text-4xl text-slate-900 dark:text-white"
          >
            Skills & Technologies
          </motion.h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((categoryObj, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
              className="p-8 rounded-2xl bg-white/60 dark:bg-dark-card border border-light-border dark:border-dark-border backdrop-blur-md shadow-xl"
            >
              <h3 className="font-sora font-bold text-xl text-slate-800 dark:text-slate-100 mb-6 border-b border-slate-200 dark:border-slate-800 pb-3 flex items-center justify-between">
                <span>{categoryObj.category}</span>
                <span className="text-xs font-normal text-slate-400 dark:text-slate-500">
                  {categoryObj.items.length} Techs
                </span>
              </h3>

              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                {categoryObj.items.map((skill, skillIdx) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skillIdx}
                      variants={skillVariants}
                      whileHover={{ scale: 1.02 }}
                      className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/40 flex flex-col gap-3 transition-colors duration-300 hover:border-primary-500/30"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          {Icon && <Icon className={`w-5 h-5 ${skill.color}`} />}
                          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-medium text-slate-400 dark:text-slate-500">
                          {skill.percentage}%
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-primary-500 to-[#22d3ee] rounded-full"
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
