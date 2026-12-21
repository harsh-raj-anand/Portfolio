import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { cardItemVariants, SPRING_NAV } from '../../animations/variants';
import { projectCategories, projectsData } from '../../data/projects';
import type { ProjectItem } from '../../types/portfolio';
import { assetUrl, cn } from '../../utils/assetUrl';
import { SectionHeader } from '../common/SectionHeader';
import { ProjectVisual } from '../ui/ProjectVisual';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof projectCategories)[number]>('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projectsData;
    return projectsData.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="projects-heading"
            eyebrow="Projects"
            title="Featured projects"
            description="Hands-on work in computer vision and machine learning, built independently and in teams."
            className="mb-0"
          />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-line bg-bg-secondary p-1"
          >
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={cn(
                    'relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm',
                    active ? 'text-accent-on' : 'text-text-secondary hover:text-text-primary',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={SPRING_NAV}
                      className="absolute inset-0 rounded-lg bg-accent"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                variants={cardItemVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="card-surface card-surface-interactive group flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-bg-tertiary">
                  {project.thumbnail ? (
                    <img
                      src={assetUrl(project.thumbnail.src)}
                      srcSet={
                        project.thumbnail.src720
                          ? `${assetUrl(project.thumbnail.src720)} 720w, ${assetUrl(project.thumbnail.src)} 1200w`
                          : undefined
                      }
                      sizes="(max-width: 768px) 100vw, 560px"
                      alt={project.thumbnail.alt}
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <ProjectVisual type={project.visualType} />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="mb-2.5 flex flex-wrap items-center gap-2">
                      {project.featured && (
                        <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-accent-on">
                          Featured
                        </span>
                      )}
                      <span className="rounded-full border border-line bg-bg-tertiary px-2.5 py-0.5 font-mono text-[0.68rem] font-medium text-text-secondary">
                        {project.status}
                      </span>
                    </div>
                    <p className="font-mono text-[0.72rem] uppercase tracking-wider text-bronze-text">
                      {project.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-text-primary">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-bg-primary px-2.5 py-1 font-mono text-[0.72rem] text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-on transition-colors hover:bg-accent-hover"
                    >
                      <span>View Details</span>
                    </button>

                    {project.links[0] && (
                      <a
                        href={project.links[0].href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-bg-primary px-4 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
                      >
                        <span>Roboflow Workspace</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
