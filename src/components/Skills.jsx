import React, { useEffect, useState, useRef } from 'react';

export default function Skills({ t }) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  if (!t || !t.soft_skills_list) return null;

  // Le technical skills hanno nomi universali, ma le etichette delle sezioni sono tradotte
  const technicalSkills = [
    { name: 'Java & Spring Boot', level: 90 },
    { name: 'HTML & CSS', level: 90 },
    { name: 'React & Tailwind', level: 80 },
    { name: 'JavaScript', level: 75 },
    { name: 'SQL & MongoDB', level: 65 }
  ];

  // Carichiamo le soft skills dall'oggetto traduzioni
  const professionalSkills = t.soft_skills_list || [];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-6 bg-darkBg">
      
      {/* Linea Divisoria Sfumata */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-40"></div>

      <div className="max-w-6xl mx-auto">
        {/* Titolo Sezione */}
        <div className="mb-16 text-center md:text-left">
          <p className="text-accent font-medium tracking-wide uppercase text-sm mb-2">
            {t.tag}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{t.title}</h2>
          <div className="w-20 h-1 bg-accent mx-auto md:mx-0 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* Colonna Sinistra: Technical Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-slate-300 mb-6 flex items-center gap-2">
              <span className="text-accent">{'</>'}</span> {t.subtitle_tech}
            </h3>
            
            {technicalSkills.map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="text-base font-medium text-slate-300">{skill.name}</span>
                  <span className="text-sm font-bold text-accent">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-3 shadow-inner overflow-hidden">
                  <div
                    className="bg-accent h-3 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.8)] transition-all duration-[1500ms] ease-out"
                    style={{ 
                      width: isVisible ? `${skill.level}%` : '0%', 
                      transitionDelay: `${index * 150}ms`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Colonna Destra: Professional Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-slate-300 mb-6 flex items-center gap-2">
              <span className="text-accent">★</span> {t.subtitle_prof}
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              {professionalSkills.map((skill, index) => (
                <div 
                  key={index} 
                  className={`bg-darkCard p-6 rounded-xl border border-slate-700 flex items-center justify-center text-center shadow-lg transition-all duration-700 hover:border-accent hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-default
                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                  `}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <span className="font-semibold text-slate-200">{skill}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}