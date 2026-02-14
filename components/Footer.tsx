import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-12 border-t border-slate-800 dark:border-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <h3 className="text-white text-xl font-bold mb-2">Zakaria Derkaoui</h3>
            <p className="text-sm">Développeur Front-end & Full Stack Junior.</p>
          </div>

          <div className="flex gap-6">
             {SOCIAL_LINKS.map((link) => (
                <a 
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                  aria-label={link.platform}
                >
                  {link.icon === 'github' && <Github size={20} />}
                  {link.icon === 'linkedin' && <Linkedin size={20} />}
                  {link.icon === 'mail' && <Mail size={20} />}
                </a>
              ))}
          </div>
        </div>
        
        <div className="border-t border-slate-800 dark:border-slate-900 mt-8 pt-8 text-center text-xs text-slate-600 dark:text-slate-500">
          <p>© {new Date().getFullYear()} Zakaria Derkaoui. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;