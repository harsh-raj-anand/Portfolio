/**
 * Minimal, GPU-composited ambient background layer in the portfolio's
 * forest-green and warm-bronze palette. Automatically pauses on
 * prefers-reduced-motion.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Slowly drifting architectural dot/line field */}
      <div className="ambient-grid-drift absolute -inset-16" />

      {/* Soft organic forest-green wash */}
      <div className="ambient-orb ambient-orb-emerald" />

      {/* Soft organic warm-bronze wash */}
      <div className="ambient-orb ambient-orb-bronze" />
    </div>
  );
}
