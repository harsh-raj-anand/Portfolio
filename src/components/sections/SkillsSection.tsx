import { motion } from 'motion/react';
import {
  BrainCircuit,
  Code2,
  Database,
  Layers,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { fadeUpVariants, REVEAL_VIEWPORT, staggerContainer } from '../../animations/variants';
import { skillCategories } from '../../data/skills';
import type { SkillCategoryId } from '../../types/portfolio';
import { cn } from '../../utils/assetUrl';
import { SectionHeader } from '../common/SectionHeader';

const CATEGORY_ICONS: Record<SkillCategoryId, typeof Code2> = {
  programming: Code2,
  'ai-cv': BrainCircuit,
  libraries: Layers,
  tools: Wrench,
  data: Database,
  'cs-security': ShieldCheck,
  professional: Users,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-line bg-bg-tertiary/40 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="skills-heading"
          eyebrow="Technical Skills"
          title="Tools, languages &amp; core strengths"
          description="Practical skills I actively use across coursework, training programs, and machine learning projects."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            const isWide = category.id === 'ai-cv' || category.id === 'professional';
            return (
              <motion.article
                key={category.id}
                variants={fadeUpVariants}
                className={cn(
                  'card-surface card-surface-interactive flex flex-col justify-between rounded-2xl p-6',
                  isWide && 'md:col-span-2 lg:col-span-1',
                )}
              >
                <div>
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-md bg-bg-tertiary px-2 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-text-secondary">
                      {category.items.length} skills
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-text-primary">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {category.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {category.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="rounded-xl border border-line bg-bg-primary px-3.5 py-2.5"
                      >
                        <div className="text-sm font-semibold text-text-primary">
                          {skill.name}
                        </div>
                        {skill.context && (
                          <div className="mt-0.5 text-xs leading-snug text-text-secondary">
                            {skill.context}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
