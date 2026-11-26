import React from 'react';
import Section from './Section';
import {
  SKILL_GROUPS,
  CATEGORY_ICONS,
  CERTIFICATIONS,
  SPOKEN_LANGUAGES,
} from '../constants';
import { Award, Languages } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <Section id="skills" title="Technical Skills &amp; Certifications" subtitle="Capabilities">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SKILL_GROUPS.map((group) => {
          const Icon = CATEGORY_ICONS[group.category];

          return (
            <div
              key={group.category}
              className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-900/10 group"
            >
              <div className="flex items-center mb-5">
                <div className="p-3 rounded-lg bg-purple-900/20 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                  {Icon && <Icon className="h-6 w-6" />}
                </div>
                <h3 className="ml-3 text-xl font-semibold text-white">{group.category}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm font-medium text-slate-300 bg-slate-800/80 rounded-lg border border-slate-700/80 hover:border-purple-500/40 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Certifications & Spoken Languages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-900/10 group">
          <div className="flex items-center mb-5">
            <div className="p-3 rounded-lg bg-purple-900/20 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="ml-3 text-xl font-semibold text-white">Certifications</h3>
          </div>

          <div className="space-y-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-3 rounded-xl bg-slate-800/50 border border-slate-800"
              >
                <span className="text-sm font-medium text-slate-200">{cert.title}</span>
                <span className="text-xs font-medium text-purple-300">{cert.issuer}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-900/10 group">
          <div className="flex items-center mb-5">
            <div className="p-3 rounded-lg bg-purple-900/20 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
              <Languages className="h-6 w-6" />
            </div>
            <h3 className="ml-3 text-xl font-semibold text-white">Languages Spoken</h3>
          </div>

          <div className="space-y-3">
            {SPOKEN_LANGUAGES.map((item) => (
              <div
                key={item.language}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 border border-slate-800"
              >
                <span className="text-sm font-medium text-slate-200">{item.language}</span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-900/30 text-purple-300 border border-purple-500/30">
                  {item.proficiency}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Skills;
