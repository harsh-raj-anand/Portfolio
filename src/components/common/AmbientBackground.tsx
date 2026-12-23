/**
 * Minimal, GPU-composited ambient background layer in the portfolio's
 * forest-green, sage-mint, and warm-bronze palette. Shifts into a rich
 * organic mesh canvas when Liquid Glass mode is enabled and pauses on
 * prefers-reduced-motion.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Rich organic mesh gradient visible only in Liquid Glass mode */}
      <div className="ambient-glass-mesh absolute inset-0" />

      {/* Slowly drifting architectural line grid */}
      <div className="ambient-grid-drift absolute -inset-16" />

      {/* Soft organic forest-green wash */}
      <div className="ambient-orb ambient-orb-emerald" />

      {/* Soft organic warm-bronze wash */}
      <div className="ambient-orb ambient-orb-bronze" />

      {/* Additional refractive color halos rendered only in Liquid Glass mode */}
      <div className="ambient-orb ambient-orb-sage" />
      <div className="ambient-orb ambient-orb-amber" />
    </div>
  );
}
