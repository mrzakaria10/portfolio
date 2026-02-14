import React from 'react';
import { EXPERIENCE } from '../constants';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const Experience: React.FC = () => {
  const work = EXPERIENCE.filter(e => e.type === 'work');
  const education = EXPERIENCE.filter(e => e.type === 'education');

  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-16 text-center">Mon Parcours</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/50 text-primary-600 dark:text-primary-400 rounded-lg">
                    <Briefcase size={24} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Expérience Pro</h3>
            </div>
            
            <div className="relative border-l-2 border-slate-200 dark:border-slate-700 ml-4 space-y-12">
              {work.map((item) => (
                <div key={item.id} className="relative pl-8 group">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-white dark:border-slate-900 group-hover:bg-primary-500 transition-colors"></div>
                  
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">{item.role}</h4>
                    <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-2 py-1 rounded mt-1 sm:mt-0 w-fit">
                      {item.period}
                    </span>
                  </div>
                  
                  <p className="text-slate-700 dark:text-slate-300 font-medium mb-2">{item.company}</p>
                  
                  <ul className="list-disc list-inside text-slate-500 dark:text-slate-400 text-sm space-y-1 marker:text-primary-400">
                    {item.description.map((desc, i) => (
                      <li key={i}>{desc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-lg">
                    <GraduationCap size={24} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Formation & Certifs</h3>
            </div>
            
            <div className="relative border-l-2 border-slate-200 dark:border-slate-700 ml-4 space-y-12">
              {education.map((item) => (
                <div key={item.id} className="relative pl-8 group">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-white dark:border-slate-900 group-hover:bg-emerald-500 transition-colors"></div>
                  
                   <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">{item.role}</h4>
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded mt-1 sm:mt-0 w-fit">
                      {item.period}
                    </span>
                  </div>
                  
                  <p className="text-slate-700 dark:text-slate-300 font-medium mb-2">{item.company}</p>
                   <ul className="list-disc list-inside text-slate-500 dark:text-slate-400 text-sm space-y-1 marker:text-emerald-400">
                    {item.description.map((desc, i) => (
                      <li key={i}>{desc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;