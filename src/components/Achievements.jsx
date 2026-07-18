import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Sparkles } from 'lucide-react';

const Achievements = () => {
  return (
    <section 
      id="achievements" 
      className="relative py-24 px-6 md:px-12 overflow-hidden bg-slate-50/50 dark:bg-transparent"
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
            <Sparkles className="w-4 h-4" /> Career Milestones
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sora font-bold text-3xl md:text-4xl text-slate-900 dark:text-white"
          >
            Achievements
          </motion.h2>
        </div>

        {/* Empty State Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-xl mx-auto p-8 md:p-12 rounded-3xl bg-white/60 dark:bg-dark-card border border-light-border dark:border-dark-border backdrop-blur-md shadow-xl text-center flex flex-col items-center justify-center"
        >
          <motion.div 
            animate={{ 
              y: [0, -8, 0],
              scale: [1, 1.03, 1]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="p-6 rounded-2xl bg-primary-500/10 text-primary-500 dark:text-primary-400 border border-primary-500/20 mb-8"
          >
            <Trophy className="w-12 h-12 md:w-16 md:h-16" />
          </motion.div>

          <h3 className="font-sora font-bold text-xl md:text-2xl text-slate-800 dark:text-white mb-4 leading-tight">
            Achievements will be updated as I continue my professional journey.
          </h3>
          
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
            I am dedicated to delivering outstanding results, optimizing systems, and building innovative products that drive success.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Achievements;
