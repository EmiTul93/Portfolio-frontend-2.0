import React from "react";
import { User, MapPin, GraduationCap, Code2 } from "lucide-react";

export default function About({ t }) {
  
  if (!t) return null;
  // Mappiamo l'array info usando le chiavi provenienti da translations.js
  const info = [
    {
      icon: <MapPin size={20} />,
      label: t.label_location,
      value: t.val_location, 
    },
    {
      icon: <GraduationCap size={20} />,
      label: t.label_education,
      value: t.val_education,
    },
    {
      icon: <Code2 size={20} />,
      label: t.label_availability,
      value: t.val_availability,
    },
    {
      icon: <User size={20} />,
      label: t.label_status,
      value: t.val_status,
    },
  ];

  return (
    <section className="py-24 px-6 bg-[#070b14]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          {/* Testo a Sinistra */}
          <div className="flex-1 space-y-8">
            <div>
              <p className="text-accent font-medium tracking-wide uppercase text-sm mb-2">
                {t.story_tag}
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                {t.title}
              </h2>
              <div className="w-16 h-1 bg-accent rounded-full mt-4 shadow-[0_0_8px_rgba(6,182,212,0.5)]"></div>
            </div>

            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                {t.p1_1} <span className="text-white font-semibold">{t.p1_front}</span>, 
                {t.p1_2} <span className="text-accent">{t.p1_react}</span> {t.p1_3} 
                <span className="text-white font-semibold"> {t.p1_back}</span>, {t.p1_4}
              </p>

              <p>
                {t.p2_1} <span className="italic text-slate-300">"{t.p2_hood}"</span> {t.p2_2}
              </p>

              <p>
                {t.p3_1} <span className="text-white font-semibold underline decoration-accent/30 underline-offset-4">{t.p3_creator}</span> {t.p3_2}
              </p>

              {/* Paragrafo Logistica */}
              <p className="pt-6 border-t border-slate-800/50 mt-6 text-slate-300">
                {t.p4_1} <span className="text-white font-bold">{t.p4_bulgaria}</span>, {t.p4_2}
                <span className="text-accent font-medium ml-1"> {t.p4_remote} </span> 
                {t.p4_3} <span className="text-white font-bold ml-1 italic underline decoration-accent/50 underline-offset-4">{t.p4_relocate}</span> 
                {t.p4_4} <span className="text-accent font-medium">{t.p4_italy}</span> {t.p4_5}
              </p>
            </div>
          </div>

          {/* Card Info a Destra */}
          <div className="flex-1 w-full max-w-md">
            <div className="bg-darkCard p-8 rounded-3xl border border-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden group">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors"></div>

              <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                {t.personal_info_title}
              </h3>

              <div className="space-y-6">
                {info.map((item, index) => (
                  <div key={index} className="flex items-start gap-4 hover:translate-x-1 transition-transform duration-300">
                    <div className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl text-accent shadow-inner">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">
                        {item.label}
                      </p>
                      <p className="text-slate-200 font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}