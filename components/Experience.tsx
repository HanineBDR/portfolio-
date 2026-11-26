import React from 'react';
import Section from './Section';
import { EXPERIENCE, PROGRAMMES } from '../constants';
import { Briefcase, Award, CheckCircle2, ShieldCheck } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Experience &amp; Programmes" subtitle="Background">
      <div className="max-w-5xl mx-auto space-y-14">
        {/* Industry Experience */}
        <div>
          <h3 className="text-lg font-semibold text-purple-300 uppercase tracking-wider mb-6 flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-purple-400" />
            Industry Experience
          </h3>
          <div className="space-y-6">
            {EXPERIENCE.map((item, index) => (
              <div
                key={index}
                className="bg-slate-900 p-6 md:p-8 rounded-2xl border border-slate-800 hover:border-purple-500/30 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-purple-900/20 rounded-lg text-purple-400">
                      <Briefcase className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white">{item.role}</h4>
                      <p className="text-purple-400 font-medium">{item.company}</p>
                    </div>
                  </div>
                  <div className="md:text-right">
                    <span className="inline-block px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-sm font-medium border border-slate-700">
                      {item.period}
                    </span>
                    <p className="text-slate-500 text-sm mt-1">{item.location}</p>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  {item.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                      <p className="text-slate-300 leading-relaxed text-sm md:text-base">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Programmes, Honours & Achievements */}
        <div>
          <h3 className="text-lg font-semibold text-purple-300 uppercase tracking-wider mb-6 flex items-center gap-2">
            <Award className="h-5 w-5 text-purple-400" />
            Programmes, Honours &amp; Achievements
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROGRAMMES.map((programme, index) => (
              <div
                key={index}
                className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800 hover:border-purple-500/40 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium border border-slate-700">
                    {programme.period}
                  </span>
                  {programme.badge && (
                    <span className="px-2.5 py-1 rounded-full bg-purple-900/30 text-purple-300 text-xs font-semibold border border-purple-500/30">
                      {programme.badge}
                    </span>
                  )}
                </div>

                <h4 className="text-lg font-bold text-white mb-1">{programme.title}</h4>
                <p className="text-purple-400 text-sm font-medium mb-4">{programme.organization}</p>

                <ul className="space-y-2.5 text-sm text-slate-300 leading-relaxed flex-1">
                  {programme.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Award className="h-4 w-4 text-indigo-400 flex-shrink-0 mt-1" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                {programme.verificationId && (
                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-2 text-xs text-slate-400">
                    <ShieldCheck className="h-4 w-4 text-purple-400 flex-shrink-0" />
                    <span>
                      Verification ID:{' '}
                      <code className="text-purple-300 font-mono">{programme.verificationId}</code>
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Experience;
