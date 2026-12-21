import { ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { assetUrl } from '../../utils/assetUrl';
import { Modal } from './Modal';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  return (
    <Modal
      open={Boolean(project)}
      onClose={onClose}
      titleId="project-detail-title"
      title={project?.title ?? ''}
      subtitle={project?.subtitle}
      maxWidthClass="max-w-3xl"
    >
      {project && (
        <div className="space-y-6">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-bg-tertiary">
            {project.thumbnail ? (
              <img
                src={assetUrl(project.thumbnail.src)}
                alt={project.thumbnail.alt}
                width={1200}
                height={750}
                className="h-full w-full object-cover"
              />
            ) : (
              <ProjectVisual type={project.visualType} />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-medium text-accent">
              {project.status}
            </span>
            <span className="inline-flex items-center rounded-full border border-line bg-bg-tertiary px-3 py-1 font-mono text-xs text-text-secondary">
              {project.category}
            </span>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-text-secondary">
              Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-text-primary sm:text-[0.95rem]">
              {project.overview}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-text-secondary">
              Role &amp; Contribution
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-text-primary sm:text-[0.95rem]">
              {project.role}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-text-secondary">
              Key Highlights
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-text-primary"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-text-secondary">
              Technologies &amp; Focus
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-line bg-bg-tertiary px-3 py-1.5 font-mono text-xs text-text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.notes && (
            <div className="flex items-start gap-2.5 rounded-xl border border-line bg-bg-tertiary p-4 text-xs leading-relaxed text-text-secondary sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-bronze-text" aria-hidden="true" />
              <p>{project.notes}</p>
            </div>
          )}

          {project.links.length > 0 && (
            <div className="flex flex-wrap gap-3 border-t border-line pt-4">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-on transition-colors hover:bg-accent-hover"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
