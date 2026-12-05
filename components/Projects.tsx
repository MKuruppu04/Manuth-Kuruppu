import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sliders } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../constants';
import ProjectImageCarousel from './ProjectImageCarousel';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'Biomedical Devices', label: 'Biomedical Devices' },
    { id: 'Analog & Sensors', label: 'Analog & Sensors' },
    { id: 'Microgravity & Research', label: 'Microgravity & Research' },
  ];

  const filteredProjects = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="relative border-t border-obsidian-800 bg-obsidian-900 py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mb-12 flex flex-col justify-between gap-6 border-b border-obsidian-800 pb-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
              Engineering Projects &amp; Prototypes
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              Selected Biomedical &amp; Research Systems
            </h2>
          </div>

          <div className="flex max-w-full items-center gap-1.5 overflow-x-auto rounded-lg border border-obsidian-800 bg-obsidian-950 p-1">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setFilter(category.id)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === category.id
                    ? 'border border-obsidian-700 bg-obsidian-800 text-emerald-300 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-obsidian-750/80 bg-obsidian-850 shadow-xl transition-colors duration-300 hover:border-emerald-500/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-obsidian-950">
                  <ProjectImageCarousel project={project} />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-900 via-obsidian-900/30 to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded border border-obsidian-700 bg-obsidian-950/85 px-3 py-1 text-[11px] font-mono backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span className="text-emerald-400">{project.category}</span>
                    <span className="text-slate-600" aria-hidden="true">·</span>
                    <span className="text-slate-300">{project.status}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="mb-2 font-display text-xl font-bold text-white transition-colors group-hover:text-emerald-300 sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mb-4 text-xs font-medium text-emerald-400/90 sm:text-sm">
                      {project.subtitle}
                    </p>
                    <p className="mb-6 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {project.overview}
                    </p>
                    <div className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-obsidian-800 pb-6 text-xs font-mono text-slate-400">
                      <span className="text-slate-300">{project.role}</span>
                      <span className="text-slate-600" aria-hidden="true">·</span>
                      <span>{project.keyFeatures[0]}</span>
                    </div>
                  </div>

                  <div>
                    <div className="mb-5 flex flex-wrap items-center gap-1.5">
                      {project.toolsUsed.map((tool) => (
                        <span key={tool} className="rounded border border-obsidian-750 bg-obsidian-900 px-2 py-0.5 text-[11px] font-mono text-slate-300">
                          {tool}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group/btn flex w-full items-center justify-center gap-2 rounded-md border border-obsidian-700 bg-obsidian-900 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-emerald-500/15 hover:text-white"
                    >
                      <Sliders className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Inspect Architecture &amp; Simulate Signal</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
