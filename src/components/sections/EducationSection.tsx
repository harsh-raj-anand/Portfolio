import { motion } from 'motion/react';
import { GraduationCap, MapPin } from 'lucide-react';
import { fadeUpVariants, REVEAL_VIEWPORT, staggerContainer } from '../../animations/variants';
import { educationData } from '../../data/education';
import { cn } from '../../utils/assetUrl';
import { SectionHeader } from '../common/SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="education-heading"
          eyebrow="Education"
          title="Academic background"
          description="My foundation in computer science, AI &amp; machine learning, and core sciences."
        />

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="relative space-y-6 border-l-2 border-line pl-6 sm:pl-9"
        >
          {educationData.map((edu) => {
            const isCurrent = edu.status === 'Current';
            return (
              <motion.li key={edu.id} variants={fadeUpVariants} className="relative">
                {/* Timeline marker */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -left-[calc(1.5rem+7px)] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:-left-[calc(2.25rem+7px)]',
                    isCurrent
                      ? 'border-accent bg-accent ring-4 ring-accent-soft'
                      : 'border-bronze bg-bg-primary',
                  )}
                />

                <div className="card-surface card-surface-interactive rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            'rounded-full px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold uppercase tracking-wider',
                            isCurrent
                              ? 'bg-accent-soft text-accent'
                              : 'bg-bg-tertiary text-text-secondary',
                          )}
                        >
                          {edu.status}
                        </span>
                        <span className="font-mono text-xs text-text-secondary">
                          {edu.period}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold leading-snug text-text-primary sm:text-xl">
                        {edu.degree}
                      </h3>
                      {edu.specialization && (
                        <p className="mt-1 text-sm font-semibold text-accent">
                          {edu.specialization}
                        </p>
                      )}
                      <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-text-primary">
                        <GraduationCap
                          className="h-4 w-4 shrink-0 text-bronze-text"
                          aria-hidden="true"
                        />
                        <span>{edu.institution}</span>
                      </p>
                      {edu.board && (
                        <p className="mt-1 text-xs text-text-secondary sm:text-[0.82rem]">
                          {edu.board}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary">
                        <MapPin className="h-3.5 w-3.5 text-bronze-text" aria-hidden="true" />
                        {edu.location}
                      </span>
                      {edu.grade && (
                        <span className="rounded-xl border border-bronze/35 bg-bronze-soft px-3 py-1 font-mono text-xs font-semibold text-bronze-text">
                          {edu.grade}
                        </span>
                      )}
                    </div>
                  </div>

                  {edu.notes && (
                    <p className="mt-4 border-t border-line pt-3.5 text-sm leading-relaxed text-text-secondary">
                      {edu.notes}
                    </p>
                  )}
                </div>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
