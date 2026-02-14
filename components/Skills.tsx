import React from 'react';
import { SKILLS } from '../constants';
import { Layout, Server, Settings, Globe } from 'lucide-react';

const SkillCard: React.FC<{ title: string; skills: string[]; icon: React.ReactNode }> = ({ title, skills, icon }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-3 bg-primary-50 dark:bg-slate-700 text-primary-600 dark:text-primary-400 rounded-lg">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-800 dark:text-white">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span 
          key={skill} 
          className="px-3 py-1 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 rounded-md text-sm font-medium border border-slate-200 dark:border-slate-700"
        >
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Compétences Techniques</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Une combinaison solide de développement frontend moderne et de fondamentaux réseaux robustes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <SkillCard 
            title="Front-end Development" 
            skills={SKILLS.frontend} 
            icon={<Layout size={24} />} 
          />
          <SkillCard 
            title="Back-end & Databases" 
            skills={SKILLS.backend} 
            icon={<Server size={24} />} 
          />
          <SkillCard 
            title="Tools & Methods" 
            skills={SKILLS.tools} 
            icon={<Settings size={24} />} 
          />
          <SkillCard 
            title="Networks & Infrastructure" 
            skills={SKILLS.network} 
            icon={<Globe size={24} />} 
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;