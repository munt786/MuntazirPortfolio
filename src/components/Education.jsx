import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Sparkles } from 'lucide-react';
import { education } from '../data/portfolioData';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (idx) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 70,
      damping: 15,
      delay: idx * 0.15
    }
  })
};

const Education = () => {
  return (
    <section 
      id="education" 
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
            <Sparkles className="w-4 h-4" /> Academic History
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sora font-bold text-3xl md:text-4xl text-slate-900 dark:text-white"
          >
            Education & Credentials
          </motion.h2>
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ 
                y: -6,
                borderColor: 'rgba(99, 102, 241, 0.3)' 
              }}
              className="p-6 md:p-8 rounded-2xl bg-white/60 dark:bg-dark-card border border-light-border dark:border-dark-border backdrop-blur-md shadow-xl flex flex-col justify-between transition-all duration-300"
            >
              <div>
                {/* Academic cap icon container */}
                <div className="p-3 w-fit rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 border border-primary-500/20 mb-6">
                  {idx === 0 ? <GraduationCap className="w-6 h-6" /> : <BookOpen className="w-6 h-6" />}
                </div>

                {/* Degree and Institution */}
                <h3 className="font-sora font-bold text-lg md:text-xl text-slate-800 dark:text-white mb-2 leading-tight">
                  {edu.degree}
                </h3>
                <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-4">
                  {edu.institution}
                </h4>
              </div>

              {/* Description */}
              <div className="border-t border-slate-200/60 dark:border-slate-800/60 pt-4 mt-6">
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;
