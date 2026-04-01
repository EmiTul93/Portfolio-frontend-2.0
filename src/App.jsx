import {motion} from 'framer-motion';
import React, { useState } from 'react';
import { translations } from './translations';
import { Mail, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import profilePic from './assets/profile-pic.png';


// Import dei componenti
import About from './components/About';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Navbar from './components/Navbar';

function App() {
  // 1. Gestione lingua (Default: Inglese)
  const [lang, setLang] = useState('en');

  // 2. Recupero traduzioni con "Paracadute": se lang è rotto, usa 'en'
  const t = translations[lang] || translations['en'];

  // DEBUG: Se apri la console (F12) vedrai se i dati arrivano
  console.log("Lingua attiva:", lang);
  console.log("Dati caricati:", t);

  return (
    <div className="min-h-screen bg-darkBg font-sans selection:bg-accent selection:text-white">
      
      {/* NAVBAR: Passiamo lang, la funzione per cambiarla e il pezzetto 'nav' */}
      <Navbar lang={lang} setLang={setLang} t={t.nav || {}} />

      {/* HERO SECTION ANIMATA*/}
      <main id="home" className="max-w-6xl mx-auto px-6 pt-32 pb-32 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
  
  {/* Testo Sinistra */}
  <motion.div 
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="flex-1 space-y-6 text-center md:text-left"
  >
    <motion.p 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="text-accent font-medium tracking-wide uppercase text-sm"
    >
      {t.hero?.welcome}
    </motion.p>
    
    <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
      {t.hero?.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-500">Emidio Tullio</span>
    </h1>
    
    <motion.h2 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="text-2xl md:text-3xl font-semibold text-slate-400"
    >
      {t.hero?.subtitle}
    </motion.h2>
    
    <p className="text-slate-400 text-lg max-w-xl leading-relaxed mx-auto md:mx-0">
      {t.hero?.description}
    </p>

    {/* Pulsanti con effetto Hover */}
    <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center md:justify-start">
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 bg-accent hover:bg-cyan-400 text-slate-900 px-6 py-3 rounded-lg font-bold transition-all shadow-lg shadow-cyan-500/30"
      >
        <Download size={20} />
        {t.hero?.cv}
      </motion.button>
    </div>
  </motion.div>

  {/* Immagine Destra con Floating Effect */}
  <motion.div 
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1 }}
    className="flex-1 flex justify-center md:justify-end"
  >
    <motion.div 
      animate={{ y: [0, -15, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-72 h-72 md:w-96 md:h-96"
    >
      <div className="absolute inset-0 bg-accent rounded-full blur-3xl opacity-20"></div>
      <img src={profilePic} alt="Emidio" className="relative w-full h-full rounded-full border-2 border-slate-700 bg-slate-800 object-cover object-top" />
    </motion.div>
  </motion.div>
</main>

      {/* SEZIONI CON TRADUZIONI: Passiamo i pezzi specifici (es. t.about) */}
      <section id="about">
        <About t={t.about || {}} />
      </section>

      <section id="skills">
        <Skills t={t.skills || {}} />
      </section>

      <section id="portfolio">
        <Portfolio t={t.portfolio || {}} />
      </section>

      <section id="contact">
        <Contact t={t.contact || {}} />
      </section>

    </div>
  );
}

export default App;