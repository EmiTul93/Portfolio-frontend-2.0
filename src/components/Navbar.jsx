import React, { useState, useEffect } from 'react';
import { Menu, X, Languages } from 'lucide-react';

export default function Navbar({ lang, setLang, t }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Gestione dello scroll per l'effetto Glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!t) {
    return null; // Se t è undefined, non crashare, semplicemente non disegnare la Navbar finché non arrivano i dati
  }
  
  // I nomi dei link vengono presi direttamente dall'oggetto delle traduzioni 't'
  const navLinks = [
    { name: t.home, href: '#home' },
    { name: t.about, href: '#about' },
    { name: t.skills, href: '#skills' },
    { name: t.portfolio, href: '#portfolio' },
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-300 px-6 py-4 ${
      scrolled ? 'bg-darkBg/80 backdrop-blur-md border-b border-slate-800 py-3' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <a href="#home" className="text-2xl font-bold tracking-tighter group z-50">
          <span className="text-accent group-hover:text-cyan-400 transition-colors">E</span>mi.
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  className="text-sm font-medium text-slate-300 hover:text-accent transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          
          {/* Selettore Lingua Desktop */}
          <button 
            onClick={() => setLang(lang === 'en' ? 'it' : 'en')}
            className="flex items-center gap-2 px-3 py-1.5 border border-slate-700 rounded-lg text-xs font-bold text-slate-300 hover:border-accent hover:bg-slate-800 transition-all"
          >
            <Languages size={14} className="text-accent" />
            <span>{lang === 'en' ? 'IT' : 'EN'}</span>
          </button>

          {/* Bottone "Let's Talk" tradotto */}
          <a 
            href="#contact" 
            className="bg-accent/10 text-accent border border-accent/20 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-accent hover:text-slate-900 transition-all shadow-lg shadow-accent/5"
          >
            {t.btn}
          </a>
        </div>

        {/* Mobile Toggle - Fixato con z-50 per stare sopra il menu */}
        <button 
          className="md:hidden text-slate-300 relative z-50 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-darkBg z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${
        isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-10'
      }`}>
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href} 
            onClick={() => setIsOpen(false)}
            className="text-3xl font-bold text-slate-300 hover:text-accent transition-colors"
          >
            {link.name}
          </a>
        ))}
        
        {/* Toggle lingua su mobile - Più grande per i pollici */}
        <button 
          onClick={() => { setLang(lang === 'en' ? 'it' : 'en'); setIsOpen(false); }}
          className="mt-4 flex items-center gap-3 text-xl font-bold text-accent border-t border-slate-800 pt-8 w-2/3 justify-center"
        >
          <Languages size={24} />
          {lang === 'en' ? 'Passa a Italiano' : 'Switch to English'}
        </button>
      </div>
    </nav>
  );
}