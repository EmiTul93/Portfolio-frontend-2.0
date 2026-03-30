import React, { useRef, useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

export default function Contact({ t }) {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  // Protezione: se i dati non sono pronti, non crashare
  if (!t) return null;

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    // CONFIGURAZIONE EMAILJS
    emailjs.sendForm(
      'service_ffif9fi',   
      'template_a6zmm5i',
      form.current, 
      'ay8BLPeuU4lgiYaok'
    )
    .then((result) => {
        alert(t.alert_success); 
        setIsSending(false);
        e.target.reset(); 
    }, (error) => {
        console.log(error.text);
        alert(t.alert_error); 
        setIsSending(false);
    });
  };

  return (
    <section className="py-24 px-6 bg-darkBg border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        
        {/* Titolo Sezione */}
        <div className="mb-16 text-center">
          <p className="text-accent font-medium tracking-wide uppercase text-sm mb-2">{t.tag}</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{t.title}</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info di Contatto (Sinistra) */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white">{t.subtitle}</h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              {t.description}
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="p-4 bg-darkCard border border-slate-700 rounded-2xl text-accent group-hover:border-accent transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">{t.label_email}</p>
                  <a href="mailto:emidio.tul@gmail.com" className="text-slate-200 font-medium hover:text-accent transition-colors">emidio.tul@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-4 bg-darkCard border border-slate-700 rounded-2xl text-accent group-hover:border-accent transition-colors">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">{t.label_location}</p>
                  <p className="text-slate-200 font-medium">{t.val_location}</p>
                </div>
              </div>
            </div>

            {/* Social Link */}
            <div className="pt-8">
              <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mb-4">{t.follow_me}</p>
              <div className="flex gap-4">
                <a href="https://github.com/EmiTul93" target="_blank" rel="noreferrer" className="p-4 bg-darkCard border border-slate-700 rounded-2xl text-slate-400 hover:text-accent hover:border-accent transition-all">
                  <FaGithub size={24} />
                </a>
                <a href="https://www.linkedin.com/in/emidio-tullio-a52aa1256/" target="_blank" rel="noreferrer" className="p-4 bg-darkCard border border-slate-700 rounded-2xl text-slate-400 hover:text-accent hover:border-accent transition-all">
                  <FaLinkedin size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Form di Contatto (Destra) */}
          <div className="bg-darkCard p-8 rounded-3xl border border-slate-800 shadow-2xl">
            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 ml-1">{t.form_name}</label>
                  <input 
                    name="from_name" 
                    required 
                    type="text" 
                    placeholder={t.ph_name} 
                    className="w-full bg-[#070b14] border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 ml-1">{t.form_email}</label>
                  <input 
                    name="from_email" 
                    required 
                    type="email" 
                    placeholder={t.ph_email} 
                    className="w-full bg-[#070b14] border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">{t.form_subject}</label>
                <input 
                  name="subject" 
                  required 
                  type="text" 
                  placeholder={t.ph_subject} 
                  className="w-full bg-[#070b14] border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">{t.form_message}</label>
                <textarea 
                  name="message" 
                  required 
                  rows="4" 
                  placeholder={t.ph_message} 
                  className="w-full bg-[#070b14] border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors resize-none"
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={isSending}
                className={`w-full font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 shadow-lg shadow-cyan-500/20 
                  ${isSending ? 'bg-slate-700 cursor-wait' : 'bg-accent hover:bg-cyan-400 text-slate-900'}`}
              >
                <Send size={20} />
                {isSending ? t.btn_sending : t.btn_send}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}