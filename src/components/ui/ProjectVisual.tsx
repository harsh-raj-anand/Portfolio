import type { ProjectItem } from '../../types/portfolio';

/**
 * Abstract editorial visual motifs in the portfolio's forest-green / warm-bronze palette.
 * Intentionally avoids portraying fake application screenshots.
 */
export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'object-detection') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-bg-tertiary"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 480 270"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle coordinate grid */}
          <defs>
            <pattern id="od-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                stroke="currentColor"
                strokeOpacity="0.07"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="480" height="270" fill="url(#od-grid)" className="text-text-primary" />

          {/* Horizon & stylized abstract scene silhouette */}
          <path
            d="M0 198 L95 148 L178 182 L272 126 L360 176 L480 140 L480 270 L0 270 Z"
            fill="var(--accent-primary)"
            fillOpacity="0.08"
          />
          <line
            x1="0"
            y1="198"
            x2="480"
            y2="198"
            stroke="var(--border-strong)"
            strokeDasharray="4 6"
          />

          {/* Primary detection frame */}
          <rect
            x="154"
            y="64"
            width="126"
            height="134"
            rx="6"
            fill="var(--accent-primary)"
            fillOpacity="0.08"
            stroke="var(--accent-primary)"
            strokeWidth="2"
          />
          {/* Corner brackets */}
          <path
            d="M154 84 V64 H174 M260 64 H280 V84 M280 178 V198 H260 M174 198 H154 V178"
            stroke="var(--accent-primary)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect x="154" y="42" width="102" height="20" rx="4" fill="var(--accent-primary)" />
          <text
            x="164"
            y="55.5"
            fill="var(--accent-on-primary)"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            TARGET_BOX
          </text>

          {/* Secondary detection frame */}
          <rect
            x="312"
            y="108"
            width="92"
            height="90"
            rx="6"
            fill="var(--accent-secondary)"
            fillOpacity="0.1"
            stroke="var(--accent-secondary)"
            strokeWidth="1.75"
            strokeDasharray="5 4"
          />
          <rect x="312" y="88" width="76" height="18" rx="4" fill="var(--accent-secondary)" />
          <text
            x="320"
            y="100.5"
            fill="#101512"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            OBJECT_02
          </text>

          {/* Small anchor crosshair */}
          <circle
            cx="92"
            cy="134"
            r="18"
            stroke="var(--accent-primary)"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <line
            x1="68"
            y1="134"
            x2="116"
            y2="134"
            stroke="var(--accent-primary)"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <line
            x1="92"
            y1="110"
            x2="92"
            y2="158"
            stroke="var(--accent-primary)"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />

          {/* Corner metadata tag */}
          <text
            x="24"
            y="246"
            fill="var(--text-secondary)"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="0.08em"
          >
            COMPUTER VISION · OBJECT DETECTION
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-bg-tertiary"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 480 270"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="emnist-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              stroke="currentColor"
              strokeOpacity="0.07"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect
          width="480"
          height="270"
          fill="url(#emnist-grid)"
          className="text-text-primary"
        />

        {/* Stylized EMNIST input matrix frame */}
        <rect
          x="74"
          y="46"
          width="148"
          height="148"
          rx="12"
          fill="var(--bg-secondary)"
          stroke="var(--border-strong)"
          strokeWidth="1.75"
        />
        {[
          [1, 0, 1],
          [2, 0, 1],
          [3, 0, 1],
          [4, 0, 1],
          [5, 0, 0.85],
          [4, 1, 0.9],
          [3, 2, 0.95],
          [4, 3, 0.95],
          [5, 4, 0.9],
          [4, 5, 0.85],
          [3, 5, 0.9],
          [2, 5, 0.9],
          [1, 5, 0.75],
          [1, 1, 0.3],
          [2, 3, 0.45],
          [3, 3, 0.8],
        ].map(([col, row, op]) => (
          <rect
            key={`${col}-${row}`}
            x={92 + col * 16}
            y={64 + row * 16}
            width="13"
            height="13"
            rx="3"
            fill="var(--accent-primary)"
            fillOpacity={op}
          />
        ))}

        {/* Arrow from matrix to classifier */}
        <path
          d="M236 120 H276 M268 113 L276 120 L268 127"
          stroke="var(--accent-secondary)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Stylized classifier output panel */}
        <rect
          x="290"
          y="58"
          width="118"
          height="124"
          rx="12"
          fill="var(--bg-secondary)"
          stroke="var(--border-strong)"
          strokeWidth="1.75"
        />
        <text
          x="306"
          y="80"
          fill="var(--text-secondary)"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
          letterSpacing="0.06em"
        >
          CLASSES
        </text>
        <rect x="306" y="96" width="84" height="10" rx="4" fill="var(--accent-primary)" />
        <rect
          x="306"
          y="116"
          width="36"
          height="10"
          rx="4"
          fill="var(--accent-secondary)"
          fillOpacity="0.6"
        />
        <rect
          x="306"
          y="136"
          width="22"
          height="10"
          rx="4"
          fill="var(--border-strong)"
          fillOpacity="0.65"
        />
        <rect
          x="306"
          y="156"
          width="14"
          height="10"
          rx="4"
          fill="var(--border-strong)"
          fillOpacity="0.45"
        />

        <text
          x="24"
          y="246"
          fill="var(--text-secondary)"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.08em"
        >
          MACHINE LEARNING · EMNIST CLASSIFICATION
        </text>
      </svg>
    </div>
  );
}
