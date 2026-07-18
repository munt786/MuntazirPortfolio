import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './hooks/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import AnimatedBackground from './components/AnimatedBackground';
import ScrollToTop from './components/ScrollToTop';
import Loader from './components/Loader';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <ThemeProvider>
      <div className="relative text-slate-800 dark:text-slate-200 transition-colors duration-500 font-sans min-h-screen">
        {/* Custom cursor glow trail */}
        <CustomCursor />

        {/* Global animated interactive backgrounds */}
        <AnimatedBackground />

        {/* Scroll Progress and Back-to-Top Indicator */}
        <ScrollToTop />

        {/* Loading Entry screen */}
        <AnimatePresence mode="wait">
          {isLoading && (
            <Loader key="loader" finishLoading={() => setIsLoading(false)} />
          )}
        </AnimatePresence>

        {/* Main Page Layout (revealed after loading) */}
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col min-h-screen overflow-x-hidden"
          >
            {/* Header Navigation */}
            <Navbar />

            {/* Stacked Portfolio Sections */}
            <main className="flex-grow">
              <Hero />
              
              <div className="space-y-12 pb-16">
                <About />
                <Skills />
                <Experience />
                <Education />
                <Projects />
                <Certifications />
                <Achievements />
                <Contact />
              </div>
            </main>

            {/* Sticky/Fixed Footer */}
            <Footer />
          </motion.div>
        )}
      </div>
    </ThemeProvider>
  );
}

export default App;
