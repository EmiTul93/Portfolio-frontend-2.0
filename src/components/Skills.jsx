import React from 'react';
import { motion } from 'framer-motion';

export default function Skills({ t }) {
  const technicalSkills = [
    'Java', 'Spring Boot', 'React', 'Tailwind CSS', 
    'JavaScript', 'SQL', 'MongoDB', 'HTML & CSS', 'Vite', 'Git'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  if (!t) return null;

  return (
    <section className="relative py-24 px-6 bg-darkBg">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="text-accent font-medium tracking-wide uppercase text-sm mb-2">{t.tag}</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{t.title}</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
        >
          {technicalSkills.map((skill, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, borderColor: '#06b6d4' }}
              className="bg-darkCard p-4 rounded-xl border border-slate-800 flex items-center justify-center text-center shadow-lg transition-colors"
            >
              <span className="font-semibold text-slate-200 tracking-wide uppercase text-xs sm:text-sm">
                {skill}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}