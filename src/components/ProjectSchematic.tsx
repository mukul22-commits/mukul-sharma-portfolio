import { ProjectItem } from '../types/portfolio';

interface ProjectSchematicProps {
  project: ProjectItem;
  accentHex: string;
}

/**
 * Renders a lightweight, domain-authentic SVG architectural schematic
 * representing the project's technical focus without fabricating screenshots.
 */
export function ProjectSchematic({ project, accentHex }: ProjectSchematicProps) {
  const isRed = project.relatedModes.includes('red-team') && !project.relatedModes.includes('blue-team');
  const isBlue = project.relatedModes.includes('blue-team');
  const strokeColor = isRed ? '#F43F5E' : isBlue ? '#38BDF8' : accentHex;

  return (
    <div className="relative flex h-32 w-full items-center justify-between overflow-hidden rounded-xl border border-slate-800/80 bg-[#070B14] px-4 py-3">
      <svg
        viewBox="0 0 280 96"
        className="h-full w-full"
        role="img"
        aria-label={`${project.name} architectural schematic`}
      >
        <defs>
          <pattern
            id={`grid-${project.id}`}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 16 0 L 0 0 0 16"
              fill="none"
              stroke="rgba(148,163,184,0.08)"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="280" height="96" fill={`url(#grid-${project.id})`} />

        {/* 3-node conceptual pipeline */}
        <line
          x1="44"
          y1="48"
          x2="132"
          y2="48"
          stroke={strokeColor}
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <line
          x1="148"
          y1="48"
          x2="236"
          y2="48"
          stroke={strokeColor}
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Node 1 */}
        <rect
          x="16"
          y="30"
          width="52"
          height="36"
          rx="6"
          fill="#0D1424"
          stroke="rgba(148,163,184,0.28)"
        />
        <text
          x="42"
          y="51"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
        >
          INPUT
        </text>

        {/* Center Core Node */}
        <rect
          x="104"
          y="24"
          width="72"
          height="48"
          rx="8"
          fill="#111A2E"
          stroke={strokeColor}
          strokeWidth="1.4"
        />
        <text
          x="140"
          y="46"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="9"
          fontWeight="600"
          fontFamily="Outfit, sans-serif"
        >
          {project.number}
        </text>
        <text
          x="140"
          y="59"
          textAnchor="middle"
          fill={strokeColor}
          fontSize="7.5"
          fontFamily="JetBrains Mono, monospace"
        >
          CORE
        </text>

        {/* Node 3 */}
        <rect
          x="212"
          y="30"
          width="52"
          height="36"
          rx="6"
          fill="#0D1424"
          stroke="rgba(148,163,184,0.28)"
        />
        <text
          x="238"
          y="51"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
        >
          OUTPUT
        </text>
      </svg>
    </div>
  );
}
