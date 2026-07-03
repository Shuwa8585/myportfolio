import React from 'react';
import { motion } from 'framer-motion';
import { skills, softSkills } from '../data/portfolioData';

const SkillCategory = ({ title, items, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay }}
    className="glass-card p-8"
  >
    <h3 className="text-xl font-bold text-white mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent inline-block">
      {title}
    </h3>
    <div className="space-y-6">
      {items.map((skill, index) => (
        <div key={index}>
          <div className="flex justify-between mb-2 text-sm">
            <span className="font-medium text-textSecondary">{skill.name}</span>
            <span className="text-white/60">{skill.level}%</span>
          </div>
          <div className="h-2 w-full bg-surface rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
            />
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  return (
    <section id="skills" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Technical <span className="text-primary">Expertise</span>
          </h2>
          <p className="text-textSecondary max-w-2xl mx-auto text-lg">
            A comprehensive overview of my technical skills and the tools I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {softSkills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass p-4 rounded-xl text-center border border-white/5 hover:border-primary/50 hover:bg-white/10 transition-colors"
            >
              <span className="text-white font-medium">{skill}</span>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <SkillCategory title="Frontend Development" items={skills.Frontend} delay={0.1} />
          <SkillCategory title="Backend & DB" items={skills.Backend} delay={0.2} />
          <SkillCategory title="UI/UX Design" items={skills.UIUX} delay={0.3} />
          <SkillCategory title="Tools & Ecosystem" items={skills.Tools} delay={0.4} />
        </div>
      </div>
    </section>
  );
};

export default Skills;
