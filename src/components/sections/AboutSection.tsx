import { motion } from 'motion/react';
import { Code2, Database, Eye, Languages } from 'lucide-react';
import { fadeUpVariants, REVEAL_VIEWPORT, staggerContainer } from '../../animations/variants';
import { profileData } from '../../data/profile';
import { FloatingGeometry, type GeometrySlot } from '../common/FloatingGeometry';
import { SectionHeader } from '../common/SectionHeader';

const FOCUS_ICONS = [Eye, Database, Code2] as const;

const ABOUT_ORBITAL_SLOTS: GeometrySlot[] = [
  { top: '3.5rem', right: '2.5rem', scale: 0.95 },
  { top: '2.5rem', right: '18%', scale: 0.85 },
  { bottom: '3rem', right: '2.5rem', scale: 0.9 },
  { top: '12rem', left: '1.5rem', scale: 0.82 },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-x-clip border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <FloatingGeometry
        variant="orbital"
        slots={ABOUT_ORBITAL_SLOTS}
        className="absolute z-0 opacity-45 sm:opacity-75"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="about-heading"
          eyebrow="About"
          title="Building practical AI &amp; ML foundations step by step"
          description="Grounded in computer science coursework, careful dataset work, and steady hands-on practice."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)] lg:gap-10">
          {/* Narrative + Languages */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={REVEAL_VIEWPORT}
            className="space-y-5"
          >
            {profileData.aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="text-base leading-[1.75] text-text-secondary sm:text-[1.03rem]"
              >
                {paragraph}
              </p>
            ))}

            <div className="card-surface mt-6 inline-flex flex-wrap items-center gap-4 rounded-2xl px-5 py-3.5">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary">
                <Languages className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Languages</span>
              </div>
              <div className="h-4 w-px bg-line" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-3 text-sm">
                {profileData.languages.map((lang) => (
                  <span key={lang.name} className="inline-flex items-center gap-1.5">
                    <span className="font-medium text-text-primary">{lang.name}</span>
                    <span className="rounded-md bg-bg-tertiary px-2 py-0.5 font-mono text-[0.72rem] text-text-secondary">
                      {lang.proficiency}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Highlight Bento Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={REVEAL_VIEWPORT}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {profileData.highlights.map((item) => (
              <motion.div
                key={item.label}
                variants={fadeUpVariants}
                className="card-surface flex flex-col justify-between rounded-2xl p-5"
              >
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-bronze-text">
                  {item.label}
                </span>
                <div className="mt-3">
                  <p className="font-display text-lg font-bold leading-snug text-text-primary">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Focus areas row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {profileData.focusAreas.map((area, index) => {
            const Icon = FOCUS_ICONS[index % FOCUS_ICONS.length];
            return (
              <motion.div
                key={area.title}
                variants={fadeUpVariants}
                className="card-surface card-surface-interactive rounded-2xl p-6"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-text-primary">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {area.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
