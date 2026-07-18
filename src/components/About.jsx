import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, BrainCircuit, Sparkles, GraduationCap } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const cardVariants = {
  offscreen: { y: 50, opacity: 0 },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0.2,
      duration: 0.8
    }
  }
};

const About = () => {
  const focusAreas = [
    {
      title: "MERN Stack Development",
      description: "Building responsive React applications connected to flexible MongoDB schemas and robust Node.js/Express.js backend architectures.",
      icon: <Code2 className="w-6 h-6 text-cyan-450" />,
      color: "from-cyan-500/10 to-blue-500/10 border-cyan-500/20"
    },
    {
      title: "Ruby on Rails",
      description: "Developing scalable backend systems following MVC patterns, integrating ActiveRecord, PostgreSQL, and building performant APIs.",
      icon: <Server className="w-6 h-6 text-red-500" />,
      color: "from-red-500/10 to-rose-500/10 border-red-500/20"
    },
    {
      title: "RESTful API Integration",
      description: "Designing structured endpoints, implementing authentication protocols, and documenting backend routes with Postman.",
      icon: <BrainCircuit className="w-6 h-6 text-purple-400" />,
      color: "from-purple-500/10 to-indigo-500/10 border-purple-500/20"
    },
    {
      title: "Database Engineering",
      description: "Designing schema relationships, optimizing active record queries, and structuring PostgreSQL, MySQL, and MongoDB databases.",
      icon: <Database className="w-6 h-6 text-emerald-400" />,
      color: "from-emerald-500/10 to-teal-500/10 border-emerald-500/20"
    }
  ];

  return (
    <section 
      id="about" 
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
            <Sparkles className="w-4 h-4" /> About Me
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sora font-bold text-3xl md:text-4xl text-slate-900 dark:text-white"
          >
            Engineering Scalable, Clean & Dynamic Applications
          </motion.h2>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 p-8 rounded-2xl bg-white/60 dark:bg-dark-card border border-light-border dark:border-dark-border backdrop-blur-md shadow-xl"
          >
            <h3 className="font-sora font-semibold text-xl text-slate-800 dark:text-slate-100 mb-4">
              My Philosophy
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              I believe in writing code that is not only functional but also clean, well-tested, and easy to maintain. My experience spanning Rails and modern Javascript frameworks allows me to adapt to different application requirements and architectures.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              I focus on the complete web development lifecycle: from initial database migrations to building highly polished, responsive frontends. I'm always refining my skills and exploring tools that enhance system performance and code readability.
            </p>
            
            <div className="grid grid-cols-2 gap-4 border-t border-slate-200 dark:border-slate-800 pt-6">
              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Based in</span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{personalInfo.location}</span>
              </div>
              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Experience Level</span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Full Stack Developer</span>
              </div>
            </div>
          </motion.div>

          {/* Right Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {focusAreas.map((area, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ 
                  y: -5,
                  boxShadow: "0 20px 40px -15px rgba(0,0,0,0.1)"
                }}
                className={`p-6 rounded-2xl bg-gradient-to-br ${area.color} bg-white/40 dark:bg-slate-900/20 border backdrop-blur-md transition-all duration-300`}
              >
                <div className="p-3 w-fit rounded-xl bg-white dark:bg-slate-900 shadow-md border border-light-border dark:border-dark-border mb-4">
                  {area.icon}
                </div>
                <h4 className="font-sora font-semibold text-base md:text-lg text-slate-800 dark:text-slate-100 mb-2">
                  {area.title}
                </h4>
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {area.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
