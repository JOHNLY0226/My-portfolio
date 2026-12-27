import Section from "../ui/Section";
import { skillCards, preferredProjectTypes } from "../../data/skills";

// Icon components
function BrowserIcon() {
  return (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="3" width="20" height="18" rx="2" />
      <path d="M2 8h20" />
      <circle cx="6" cy="5.5" r="0.5" fill="currentColor" />
      <circle cx="8" cy="5.5" r="0.5" fill="currentColor" />
      <circle cx="10" cy="5.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

function ServerIcon() {
  return (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="8" rx="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" />
      <path d="M6 6h.01M6 18h.01" />
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  );
}

function getIcon(style: string) {
  switch (style) {
    case 'frontend':
      return <BrowserIcon />;
    case 'backend':
      return <ServerIcon />;
    case 'database':
      return <DatabaseIcon />;
    case 'devops':
      return <CloudIcon />;
    default:
      return null;
  }
}

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      titleRight={
        <a
          href="https://github.com/JOHNLY0226"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#EF2B2D] hover:text-[#FF4245] font-bold uppercase transition-colors text-sm"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          View GitHub →
        </a>
      }
    >
      {/* Skill cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
        {skillCards.map((card) => (
          <div
            key={card.id}
            className={`skill-card skill-card-${card.style} relative p-6 rounded-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl`}
          >
            {/* Large faded number */}
            <div className="skill-card-number absolute top-2 right-4 text-8xl font-bold opacity-10 select-none pointer-events-none" style={{ fontFamily: "var(--font-oswald)" }}>
              {card.number}
            </div>

            {/* Terminal header for backend card */}
            {card.style === 'backend' && (
              <div className="flex gap-1.5 mb-4">
                <div className="w-3 h-3 rounded-full bg-[#EF2B2D]" />
                <div className="w-3 h-3 rounded-full bg-[#EF2B2D] opacity-60" />
                <div className="w-3 h-3 rounded-full bg-[#EF2B2D] opacity-30" />
              </div>
            )}

            {/* Icon */}
            <div className="mb-4 relative z-10">
              {getIcon(card.style)}
            </div>

            {/* Title */}
            <h3
              className="text-xl font-bold uppercase mb-4 relative z-10"
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              {card.title}
            </h3>

            {/* Skills chips */}
            <div className="flex flex-wrap gap-2 relative z-10">
              {card.skills.map((skill) => (
                <span
                  key={skill}
                  className={`skill-chip skill-chip-${card.style} px-3 py-1.5 text-sm rounded-full transition-colors`}
                  style={card.style === 'backend' ? { fontFamily: 'monospace' } : undefined}
                >
                  {card.style === 'database' && (
                    <span className="inline-block w-1.5 h-1.5 bg-[#EF2B2D] rounded-full mr-1.5" />
                  )}
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Preferred project types */}
      <div className="preferred-types-strip mt-8 p-6 rounded-lg border-2 border-zinc-800 bg-zinc-900/30">
        <h4 className="text-sm uppercase font-bold text-zinc-400 mb-2 tracking-wider" style={{ fontFamily: "var(--font-oswald)" }}>
          Preferred project types
        </h4>
        <p className="text-xl text-zinc-200 font-medium" style={{ fontFamily: "var(--font-inter)" }}>
          {preferredProjectTypes}
        </p>
      </div>
    </Section>
  );
}
