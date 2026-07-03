import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MessageSquare } from 'lucide-react';

const titles = [
  "Frontend Engineer",
  "UI Designer",
  "Product Designer",
  "React Developer",
  "Creative Thinker"
];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="hidden md:block absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
        <div className="hidden md:block absolute top-1/3 right-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />
        <div className="hidden md:block absolute bottom-1/4 left-1/2 w-96 h-96 bg-accent/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        <div className="hero-gradient absolute inset-0" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-primary font-medium tracking-wider uppercase mb-4">Hello, I'm</h2>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight">
              Shua Esther <br />
              <span className="text-2xl md:text-3xl lg:text-5xl text-textSecondary font-normal mt-2 block">
                Software Engineer & <br className="hidden lg:block" /> UI/UX Designer
              </span>
            </h1>

            <div className="h-12 mb-6 flex items-center">
              <span className="text-xl lg:text-2xl text-textSecondary mr-2">I am a</span>
              <div className="relative h-full overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={titleIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-xl lg:text-2xl font-bold text-gradient whitespace-nowrap"
                  >
                    {titles[titleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <p className="text-lg text-textSecondary max-w-lg mb-10 leading-relaxed">
              I design intuitive interfaces and build scalable applications that transform ideas into exceptional digital experiences.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="group relative inline-flex items-center justify-center px-8 py-4 text-sm font-bold text-white transition-all duration-200 bg-primary rounded-full hover:bg-primary/90 hover:scale-105 overflow-hidden">
                <span className="relative z-10 flex items-center">
                  View My Work
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-primary via-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
              <a href="#contact" className="group inline-flex items-center justify-center px-8 py-4 text-sm font-bold text-white transition-all duration-200 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:scale-105">
                Let's Talk
                <MessageSquare size={16} className="ml-2" />
              </a>
            </div>
          </motion.div>

          {/* Image / Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block h-[600px] w-full"
          >
            {/* Main Glass Card representing a creative workspace */}
            <div className="absolute inset-0 m-auto w-3/4 h-3/4 glass-card rounded-3xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-500 overflow-hidden">
               <div className="w-full h-8 flex items-center space-x-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
               </div>
               <div className="space-y-4">
                  <div className="h-4 w-3/4 bg-white/10 rounded animate-pulse" />
                  <div className="h-4 w-1/2 bg-white/10 rounded animate-pulse" />
                  <div className="h-32 w-full bg-primary/20 rounded-xl border border-primary/30 mt-8 flex items-center justify-center relative overflow-hidden">
                    <motion.div 
                      className="absolute w-20 h-20 bg-secondary/40 rounded-full blur-xl"
                      animate={{
                        x: [-50, 50, -50],
                        y: [-20, 20, -20],
                      }}
                      transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                    />
                    <span className="text-primary font-mono text-sm relative z-10">&lt;Code /&gt; meets Design</span>
                  </div>
               </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute top-10 right-10 glass p-4 rounded-xl shadow-2xl"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-bold">UI</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute bottom-20 left-0 glass p-4 rounded-xl shadow-2xl"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                <span className="text-white font-bold text-xl">{'{}'}</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
