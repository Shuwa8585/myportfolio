import React from 'react';
import { motion } from 'framer-motion';
import { statistics } from '../data/portfolioData';
import { Code2, Target, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-3xl transform rotate-6 opacity-50 blur-lg" />
              <div className="absolute inset-0 glass-card rounded-3xl overflow-hidden flex items-center justify-center p-2 border border-white/10">
                {/* Placeholder for real image */}
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                  alt="Shua Esther" 
                  className="w-full h-full object-cover rounded-2xl filter grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {statistics.map((stat, index) => (
                <div key={index} className="glass p-6 rounded-2xl text-center hover:-translate-y-1 transition-transform">
                  <h3 className="text-3xl font-bold text-white mb-2">{stat.value}</h3>
                  <p className="text-sm text-textSecondary">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Biography */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="glass-card p-8 space-y-6">
              <h3 className="text-2xl font-bold text-white flex items-center">
                <Code2 className="text-primary mr-3" />
                The Journey
              </h3>
              <p className="text-textSecondary leading-relaxed text-lg">
                I am a passionate Software Engineer and UI/UX Designer dedicated to crafting digital products that are not only beautiful but also highly functional. With a strong foundation in modern web technologies, I bridge the gap between design and engineering.
              </p>
              <p className="text-textSecondary leading-relaxed text-lg">
                My approach focuses on clean code, scalable architecture, and intuitive user experiences. I believe that every pixel matters and every line of code should serve a purpose.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="glass p-6 rounded-2xl border-l-4 border-l-primary">
                <Target className="text-primary mb-4" size={32} />
                <h4 className="text-xl font-bold text-white mb-2">Mission</h4>
                <p className="text-sm text-textSecondary">
                  To build inclusive, accessible, and high-performance digital solutions that solve real-world problems.
                </p>
              </div>
              <div className="glass p-6 rounded-2xl border-l-4 border-l-accent">
                <Zap className="text-accent mb-4" size={32} />
                <h4 className="text-xl font-bold text-white mb-2">Vision</h4>
                <p className="text-sm text-textSecondary">
                  To shape the future of web interaction through innovative design and cutting-edge technology.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
