import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import medicalPic from '../assets/studio-medico.jpg';

// Assicurati che i percorsi delle immagini siano corretti o usa URL placeholder come ho fatto qui
export default function Portfolio({ t }) {
  
  // Se i dati delle traduzioni non sono carichi, non renderizzare per evitare errori
  if (!t || !t.projects) return null;

  // Definiamo i progetti con lo stack tecnologico esatto analizzato dai tuoi repository
  const projects = [
    {
      id: 1,
      title: t.projects[0].title,
      description: t.projects[0].desc,
      // Stack basato su React 19 e Vite
      tech: ['React 19', 'Tailwind CSS', 'Vite', 'AOS'], 
      image: medicalPic,
      liveDemo: 'https://portfolio-psicologa-template.netlify.app/' 
    },
    {
      id: 2,
      title: t.projects[1].title,
      description: t.projects[1].desc,
      // Stack basato su Vanilla JS modulare
      tech: ['JavaScript ES6+', 'Tailwind CSS', 'HTML5', 'Component-based JS'], 
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop', 
      liveDemo: 'https://dalciociaro-restaurant.netlify.app/' 
    },
    {
  id: 3,
  title: t.projects[2].title,
  description: t.projects[2].desc,
  tech: ['React', 'Tailwind CSS', 'Recharts', 'Axios', 'Framer Motion'],
  image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop', 
  liveDemo: 'https://dashboard-crypto-market.netlify.app/' 
}
  ];

  return (
    <section className="py-24 px-6 bg-[#070b14] relative overflow-hidden">
      {/* Linea decorativa superiore */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent"></div>
      
      <div className="max-w-6xl mx-auto">
        {/* Intestazione Sezione Animata */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="text-accent font-medium tracking-wide uppercase text-sm mb-2">
            {t.tag}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t.title}
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
        </motion.div>

        {/* Griglia Progetti Animata */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="group bg-darkCard rounded-3xl overflow-hidden border border-slate-800 hover:border-accent/30 transition-all duration-500 flex flex-col shadow-2xl"
            >
              {/* Contenitore Immagine */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>

              {/* Contenuto della Card */}
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 text-sm mb-8 leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Tag Tecnologici */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, i) => (
                    <span 
                      key={i} 
                      className="text-[10px] uppercase tracking-tighter font-bold text-accent bg-accent/5 border border-accent/20 px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Tasto Live Demo - Solid & Protagonista */}
                <motion.a 
                  href={project.liveDemo} 
                  target="_blank" 
                  rel="noreferrer" 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-accent hover:bg-cyan-400 text-slate-900 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20"
                >
                  <ExternalLink size={18} />
                  {t.view_demo}
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}