import { motion } from 'motion/react';
import { Award, Calendar, ExternalLink } from 'lucide-react';
import { fadeUpVariants, REVEAL_VIEWPORT, staggerContainer } from '../../animations/variants';
import { trainingData } from '../../data/training';
import { SectionHeader } from '../common/SectionHeader';

interface TrainingSectionProps {
  onOpenCertificateById: (certificateId: string) => void;
}

export function TrainingSection({ onOpenCertificateById }: TrainingSectionProps) {
  return (
    <section
      id="training"
      aria-labelledby="training-heading"
      className="border-t border-line bg-bg-tertiary/40 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="training-heading"
          eyebrow="Internships &amp; Training"
          title="Internships &amp; training"
          description="Hands-on online programs completed alongside my undergraduate degree."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {trainingData.map((entry) => (
            <motion.article
              key={entry.id}
              variants={fadeUpVariants}
              className="card-surface card-surface-interactive flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[0.7rem] font-medium text-accent">
                    {entry.type}
                  </span>
                  {entry.mode && (
                    <span className="font-mono text-[0.7rem] text-text-secondary">
                      {entry.mode}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-text-primary">
                  {entry.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-bronze-text">
                  {entry.organization}
                </p>

                <div className="mt-3.5 flex items-center gap-2 font-mono text-xs text-text-secondary">
                  <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{entry.duration ?? entry.period}</span>
                </div>

                {entry.outcome && (
                  <div className="mt-2.5 flex items-start gap-2 text-xs font-medium text-text-primary">
                    <Award
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{entry.outcome}</span>
                  </div>
                )}

                <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                  {entry.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {entry.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-line bg-bg-primary px-2.5 py-1 font-mono text-[0.7rem] text-text-secondary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {entry.certificateId && (
                <div className="mt-6 border-t border-line pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenCertificateById(entry.certificateId!)}
                    className="editorial-link text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
