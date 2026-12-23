import { motion } from 'motion/react';
import { MOTION_DURATION, MOTION_EASE, REVEAL_VIEWPORT } from '../../animations/variants';
import { cn } from '../../utils/assetUrl';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  id?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  id,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 1, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION_DURATION.reveal, ease: MOTION_EASE }}
      viewport={REVEAL_VIEWPORT}
      className={cn(
        'mb-10 sm:mb-12',
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl',
        className,
      )}
    >
      <div
        className={cn(
          'mb-3 inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-bronze-text',
          align === 'center' && 'justify-center',
        )}
      >
        <span className="h-px w-6 bg-bronze" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={id}
        className="font-display text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-text-primary"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-base leading-relaxed text-text-secondary sm:text-[1.05rem]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
