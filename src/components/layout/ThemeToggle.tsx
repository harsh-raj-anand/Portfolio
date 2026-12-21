import { Monitor, Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';
import type { ThemeMode } from '../../types/portfolio';
import { cn } from '../../utils/assetUrl';

const MODE_META: Record<ThemeMode, { label: string; nextLabel: string }> = {
  light: { label: 'Light', nextLabel: 'Switch to dark theme' },
  dark: { label: 'Dark', nextLabel: 'Switch to system theme' },
  system: { label: 'System', nextLabel: 'Switch to light theme' },
};

export function ThemeToggle({ variant = 'compact' }: { variant?: 'compact' | 'segmented' }) {
  const { mode, cycleMode, setMode } = useTheme();

  if (variant === 'segmented') {
    const options: Array<{ value: ThemeMode; label: string; Icon: typeof Sun }> = [
      { value: 'light', label: 'Light', Icon: Sun },
      { value: 'dark', label: 'Dark', Icon: Moon },
      { value: 'system', label: 'System', Icon: Monitor },
    ];

    return (
      <div
        role="group"
        aria-label="Color theme"
        className="inline-flex w-full items-center gap-1 rounded-xl border border-line bg-bg-tertiary p-1"
      >
        {options.map(({ value, label, Icon }) => {
          const active = mode === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setMode(value)}
              aria-pressed={active}
              className={cn(
                'relative flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors',
                active ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary',
              )}
            >
              {active && (
                <motion.span
                  layoutId="mobile-theme-active"
                  className="absolute inset-0 rounded-lg border border-line bg-bg-secondary shadow-xs"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const meta = MODE_META[mode];

  return (
    <button
      type="button"
      onClick={cycleMode}
      aria-label={`Theme: ${meta.label}. ${meta.nextLabel}`}
      title={`Theme: ${meta.label} (${meta.nextLabel})`}
      data-testid="theme-toggle"
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-bg-secondary text-text-primary transition-colors hover:border-line-strong hover:text-accent active:scale-95"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mode}
          initial={{ opacity: 0, rotate: -20, scale: 0.8 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 20, scale: 0.8 }}
          transition={{ duration: 0.16 }}
          className="inline-flex items-center justify-center"
        >
          {mode === 'light' && <Sun className="h-[18px] w-[18px]" aria-hidden="true" />}
          {mode === 'dark' && <Moon className="h-[18px] w-[18px]" aria-hidden="true" />}
          {mode === 'system' && <Monitor className="h-[18px] w-[18px]" aria-hidden="true" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
