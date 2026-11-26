import React from 'react';
import Section from './Section';
import { PROJECTS } from '../constants';
import { Github, ExternalLink, PlayCircle, Award } from 'lucide-react';

const Projects: React.FC = () => {
  const handlePlaceholderClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url?: string
  ) => {
    if (!url || url === '#') {
      e.preventDefault();
    }
  };

  return (
    <Section id="projects" title="Selected Projects" subtitle="What I've Built" className="bg-slate-900/30">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, index) => {
          const hasActionBar =
            project.showActionPlaceholders ||
            Boolean(project.githubUrl) ||
            Boolean(project.demoUrl) ||
            Boolean(project.videoUrl);

          return (
            <div
              key={index}
              className="group relative bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-purple-500/50 transition-all duration-300 flex flex-col h-full hover:-translate-y-2"
            >
              {/* Image Overlay */}
              <div className="relative h-48 overflow-hidden bg-slate-950">
                <div className="absolute inset-0 bg-purple-900/20 group-hover:bg-purple-900/0 transition-colors z-10"></div>
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 z-20 flex flex-wrap gap-2 justify-end">
                  <span className="px-3 py-1 bg-slate-950/80 backdrop-blur-sm text-purple-300 text-xs font-bold rounded-full border border-purple-500/30">
                    {project.type}
                  </span>
                </div>
                {project.period && (
                  <div className="absolute bottom-3 left-4 z-20">
                    <span className="px-2.5 py-1 bg-slate-950/85 backdrop-blur-sm text-slate-300 text-xs font-medium rounded-md border border-slate-700/80">
                      {project.period}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col">
                {(project.role || project.badge) && (
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    {project.role && (
                      <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        {project.role}
                      </span>
                    )}
                    {project.badge && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-purple-900/40 text-purple-300 border border-purple-500/30">
                        <Award className="h-3 w-3" />
                        {project.badge}
                      </span>
                    )}
                  </div>
                )}

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-slate-400 text-sm mb-3 leading-relaxed">
                  {project.description}
                </p>

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-1.5 mb-4 text-xs text-slate-400 leading-relaxed flex-1">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-purple-500 flex-shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {!project.highlights?.length && <div className="flex-1" />}

                <div className="flex flex-wrap gap-2 mb-5 pt-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium text-slate-300 bg-slate-800 rounded border border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {hasActionBar && (
                  <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-800 mt-auto">
                    <a
                      href={project.demoUrl || '#'}
                      onClick={(e) => handlePlaceholderClick(e, project.demoUrl)}
                      target={project.demoUrl && project.demoUrl !== '#' ? '_blank' : undefined}
                      rel={project.demoUrl && project.demoUrl !== '#' ? 'noopener noreferrer' : undefined}
                      title={project.demoUrl === '#' ? 'Live Demo link placeholder' : 'Live Demo'}
                      className="flex items-center text-sm text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      <ExternalLink className="h-4 w-4 mr-1.5" /> Live Demo
                    </a>
                    <a
                      href={project.githubUrl || '#'}
                      onClick={(e) => handlePlaceholderClick(e, project.githubUrl)}
                      target={project.githubUrl && project.githubUrl !== '#' ? '_blank' : undefined}
                      rel={project.githubUrl && project.githubUrl !== '#' ? 'noopener noreferrer' : undefined}
                      title={project.githubUrl === '#' ? 'GitHub Repository link placeholder' : 'GitHub Repository'}
                      className="flex items-center text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      <Github className="h-4 w-4 mr-1.5" /> GitHub Repository
                    </a>
                    <a
                      href={project.videoUrl || '#'}
                      onClick={(e) => handlePlaceholderClick(e, project.videoUrl)}
                      target={project.videoUrl && project.videoUrl !== '#' ? '_blank' : undefined}
                      rel={project.videoUrl && project.videoUrl !== '#' ? 'noopener noreferrer' : undefined}
                      title={project.videoUrl === '#' ? 'Demo Video link placeholder' : 'Demo Video'}
                      className="flex items-center text-sm text-indigo-400 hover:text-indigo-300 transition-colors ml-auto"
                    >
                      <PlayCircle className="h-4 w-4 mr-1.5" /> Demo Video
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
};

export default Projects;
