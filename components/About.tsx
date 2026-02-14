import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { MapPin, Mail, Phone } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">À Propos de moi</h2>
                <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-700">
                <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-8">
                    {PERSONAL_INFO.aboutLong}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700">
                        <div className="bg-blue-50 dark:bg-slate-700 p-2 rounded-full text-primary-600 dark:text-primary-400">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Localisation</p>
                            <p className="text-slate-800 dark:text-slate-200 font-medium">{PERSONAL_INFO.location}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700">
                        <div className="bg-blue-50 dark:bg-slate-700 p-2 rounded-full text-primary-600 dark:text-primary-400">
                            <Mail size={20} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Email</p>
                            <a href={`mailto:${PERSONAL_INFO.email}`} className="text-slate-800 dark:text-slate-200 font-medium hover:text-primary-600 truncate max-w-[150px] block">
                                {PERSONAL_INFO.email}
                            </a>
                        </div>
                    </div>

                     <div className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700">
                        <div className="bg-blue-50 dark:bg-slate-700 p-2 rounded-full text-primary-600 dark:text-primary-400">
                            <Phone size={20} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Téléphone</p>
                            <p className="text-slate-800 dark:text-slate-200 font-medium">{PERSONAL_INFO.phone}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;