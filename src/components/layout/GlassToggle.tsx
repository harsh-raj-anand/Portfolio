import { Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../utils/assetUrl';

export function GlassToggle({ variant = 'compact' }: { variant?: 'compact' | 'row' }) {
  const { glassEnabled, toggleGlass } = useTheme();

  if (variant === 'row') {
    return (
      <button
        type="button"
        onClick={toggleGlass}
        role="switch"
        aria-checked={glassEnabled}
        data-testid="glass-toggle-mobile"
        className="flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-bg-tertiary px-3.5 py-2.5 text-left transition-colors hover:border-line-strong"
      >
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-text-primary">
          <Sparkles
            className={cn('h-3.5 w-3.5', glassEnabled ? 'text-accent' : 'text-text-secondary')}
            aria-hidden="true"
          />
          <span>Liquid Glass</span>
        </span>
        <span
          className={cn(
            'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 transition-colors duration-200',
            glassEnabled ? 'border-accent bg-accent' : 'border-line-strong bg-bg-secondary',
          )}
        >
          <motion.span
            layout
            transition={{ type: 'spring', stiffness: 460, damping: 32 }}
            className={cn(
              'h-4 w-4 rounded-full shadow-sm',
              glassEnabled ? 'ml-auto bg-accent-on' : 'mr-auto bg-text-secondary/60',
            )}
          />
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleGlass}
      aria-pressed={glassEnabled}
      aria-label={`Liquid Glass effect: ${glassEnabled ? 'On' : 'Off'}. Click to turn ${glassEnabled ? 'off' : 'on'}.`}
      title={`Liquid Glass: ${glassEnabled ? 'On' : 'Off'}`}
      data-testid="glass-toggle"
      className={cn(
        'glass-btn relative inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all active:scale-95',
        glassEnabled
          ? 'glass-btn-active border-accent/60 bg-accent-soft text-accent'
          : 'border-line bg-bg-secondary text-text-secondary hover:border-line-strong hover:text-text-primary',
      )}
    >
      <Sparkles className="h-[17px] w-[17px]" aria-hidden="true" />
      <span
        aria-hidden="true"
        className={cn(
          'absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full transition-opacity',
          glassEnabled ? 'bg-accent opacity-100' : 'opacity-0',
        )}
      />
    </button>
  );
}
