import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa'; 
import medicalPic from '../assets/studio-medico.jpg';

export default function Portfolio({ t }) {
  // Stato per il filtro: usiamo 'All' come valore logico interno
  const [activeFilter, setActiveFilter] = useState('All');

  // Controllo di sicurezza: se t non è ancora caricato, non renderizzare
  if (!t || !t.projects) return null;

  // Array dei progetti che attinge direttamente dalle traduzioni passate come prop
  const projects = [
    {
      id: 1,
      title: t.projects[0].title,
      category: 'Front-End',
      description: t.projects[0].desc,
      tech: ['React', 'Tailwind CSS', 'Vite'],
      image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=800&auto=format&fit=crop', 
      githubLink: 'https://github.com/EmiTul93', 
      liveDemo: 'https://tuo-link-vercel.vercel.app' 
    },
    {
      id: 2,
      title: t.projects[1].title,
      category: 'Back-End',
      description: t.projects[1].desc,
      tech: ['Java', 'Spring Boot', 'MySQL', 'Hibernate'],
      image: medicalPic, 
      githubLink: 'https://github.com/EmiTul93', 
      liveDemo: null 
    },
    {
      id: 3,
      title: t.projects[2].title,
      category: 'Full-Stack',
      description: t.projects[2].desc,
      tech: ['React', 'Java', 'Spring Boot', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop', 
      githubLink: 'https://github.com/EmiTul93', 
      liveDemo: null 
    }
  ];

  // Etichette dei filtri: 'All' viene tradotto tramite t.filter_all
  const filters = [
    { label: t.filter_all, value: 'All' },
    { label: 'Front-End', value: 'Front-End' },
    { label: 'Back-End', value: 'Back-End' },
    { label: 'Full-Stack', value: 'Full-Stack' }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section className="py-24 px-6 bg-[#070b14] relative">
      {/* Linea decorativa superiore */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent"></div>
      
      <div className="max-w-6xl mx-auto">
        {/* Header della sezione */}
        <div className="mb-12 text-center">
          <p className="text-accent font-medium tracking-wide uppercase text-sm mb-2">
            {t.tag}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t.title}
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
        </div>

        {/* Pulsanti Filtro */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === f.value
                  ? 'bg-accent text-slate-900 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                  : 'bg-darkCard text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Griglia Progetti */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              className="group bg-darkCard rounded-2xl overflow-hidden border border-slate-800 hover:border-accent/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] flex flex-col"
            >
              {/* Immagine con overlay dinamico */}
              <div className="relative h-48 overflow-hidden shrink-0">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>

              {/* Contenuto Card */}
              <div className="p-6 flex flex-col flex-1">
                <span className="text-accent text-xs font-bold uppercase tracking-wider mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-3 leading-tight">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-6 flex-1">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider font-bold text-slate-300 bg-slate-800/50 border border-slate-700 px-2.5 py-1 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer Link */}
                <div className="flex items-center gap-4 pt-4 border-t border-slate-700/50 mt-auto">
                  <a 
                    href={project.githubLink} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-slate-400 hover:text-accent transition-colors flex items-center gap-2 text-sm font-semibold"
                  >
                    <FaGithub size={18} /> 
                    {t.view_code}
                  </a>
                  
                  {project.liveDemo && (
                    <a 
                      href={project.liveDemo} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-slate-400 hover:text-accent transition-colors flex items-center gap-2 text-sm font-semibold ml-auto"
                    >
                      <ExternalLink size={18} />
                      {t.view_demo}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}