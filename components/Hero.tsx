import React, { useState } from 'react';
import { Download, ArrowRight, Github, Linkedin, Mail, FileText, X } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../constants';

const Hero: React.FC = () => {
  const [showCVModal, setShowCVModal] = useState(false);

  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-full h-full overflow-hidden opacity-30 dark:opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-72 h-72 bg-blue-200 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold mb-6 animate-fade-in-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
              </span>
              Disponible pour de nouvelles opportunités
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight mb-6">
              Salut, je suis <br />
              <span className="text-primary-600 dark:text-primary-400">
                {PERSONAL_INFO.name}
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <a 
                href="#contact" 
                className="px-8 py-4 bg-primary-600 text-white rounded-full font-semibold hover:bg-primary-700 transition-all flex items-center gap-2 shadow-lg shadow-primary-200 dark:shadow-none transform hover:-translate-y-1"
              >
                Me contacter <ArrowRight size={18} />
              </a>
              <button 
                onClick={() => setShowCVModal(true)}
                className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-white border border-slate-200 dark:border-slate-700 rounded-full font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2 hover:border-slate-300 dark:hover:border-slate-600"
              >
                Télécharger CV <Download size={18} />
              </button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-6">
              {SOCIAL_LINKS.map((link) => (
                <a 
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 dark:text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors transform hover:scale-110"
                  aria-label={link.platform}
                >
                  {link.icon === 'github' && <Github size={24} />}
                  {link.icon === 'linkedin' && <Linkedin size={24} />}
                  {link.icon === 'mail' && <Mail size={24} />}
                </a>
              ))}
            </div>
          </div>

          <div className="flex-1 order-1 lg:order-2 flex justify-center relative">
            {/* Image Container with Portrait Aspect Ratio */}
            <div className="relative w-72 h-96 md:w-80 md:h-[28rem] lg:w-[420px] lg:h-[560px]">
                {/* Abstract shape behind */}
               <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 left-0 w-full h-full text-primary-100 dark:text-slate-800 z-0 transform scale-110">
                  <path fill="currentColor" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-4.9C93.5,9.3,82.2,22.9,71.3,34.5C60.4,46.1,49.9,55.7,38.1,62.8C26.3,69.9,13.2,74.5,0.4,73.8C-12.4,73.1,-24.8,67.1,-35.8,59.3C-46.8,51.5,-56.4,41.9,-64.5,30.6C-72.6,19.3,-79.2,6.3,-78.3,-6.2C-77.4,-18.7,-69,-30.7,-59.2,-40.8C-49.4,-50.9,-38.2,-59.1,-26.4,-68.2C-14.6,-77.3,-2.2,-87.3,12.1,-89.1C26.4,-90.9,52.8,-84.5,44.7,-76.4Z" transform="translate(100 100)" />
                </svg>
                {/* Image Frame */}
                <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-white dark:border-slate-700 bg-slate-200 dark:bg-slate-800">
                  <img 
                    src="https://github.com/mrzakaria10.png" 
                    alt={PERSONAL_INFO.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle overlay */}
                  <div className="absolute inset-0 bg-primary-900/10 mix-blend-overlay"></div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl z-20 flex items-center gap-3 animate-bounce-slow border border-slate-100 dark:border-slate-700">
                   <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-full text-blue-600 dark:text-blue-400">
                     <Download size={20} />
                   </div>
                   <div>
                     <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold">Expérience</p>
                     <p className="font-bold text-slate-800 dark:text-white">2+ Ans (IT)</p>
                   </div>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* CV Selection Modal */}
      {showCVModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setShowCVModal(false)}
          ></div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-md relative shadow-2xl border border-slate-100 dark:border-slate-700 transform transition-all scale-100 animate-fade-in-up">
            <button 
              onClick={() => setShowCVModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X size={24} />
            </button>
            
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">
              Télécharger mon CV
            </h3>
            
            <div className="space-y-4">
              <a 
                href="/cv-fullstack.pdf" 
                download
                className="flex items-center gap-4 p-4 rounded-xl border-2 border-slate-100 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all group cursor-pointer"
              >
                <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-lg text-primary-600 dark:text-primary-400 group-hover:bg-primary-100 dark:group-hover:bg-primary-800">
                  <FileText size={24} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-slate-900 dark:text-white">Développeur Full Stack</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Spécialisé React, Spring Boot, Angular</p>
                </div>
              </a>

              <a 
                href="/cv-network.pdf" 
                download
                className="flex items-center gap-4 p-4 rounded-xl border-2 border-slate-100 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all group cursor-pointer"
              >
                <div className="bg-emerald-100 dark:bg-emerald-900/50 p-3 rounded-lg text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-800">
                  <FileText size={24} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-slate-900 dark:text-white">Technicien Réseaux</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Administration Cisco, Maintenance LAN</p>
                </div>
              </a>
            </div>
            
            <p className="text-center text-xs text-slate-400 mt-6">
              Sélectionnez la version qui correspond le mieux à vos besoins.
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;