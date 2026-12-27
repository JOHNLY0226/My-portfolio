"use client";

import Section from "../ui/Section";

const projects = [
  {
    id: "01",
    name: "Menti",
    description: "Privacy-first mental wellness app for Filipino students.",
    tech: "React Native, Expo",
    github: "https://github.com/JOHNLY0226/Menti-Mental-Wellness-App",
    image: "/projects/menti.png",
  },
  {
    id: "02",
    name: "Barangay Information System",
    description: "Web system for managing barangay information.",
    tech: "TypeScript, Next.js",
    github: "https://github.com/JOHNLY0226/Barangay-Information-System",
    image: "/projects/barangay.png",
  },
  {
    id: "03",
    name: "Mood Tracker",
    description: "Log daily moods and sleep, and view trends in charts.",
    tech: "React, TypeScript",
    github: "https://github.com/JOHNLY0226/Mood-Tracker",
    image: "/projects/mood-tracker.png",
  },
  {
    id: "04",
    name: "Coming soon",
    description: "Next project in progress.",
    tech: null,
    github: null,
    image: null,
  },
];

export default function SelectedProjects() {
  return (
    <Section
      id="projects"
      title="Selected Projects"
      titleRight={
        <a
          href="https://github.com/JOHNLY0226"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#EF2B2D] hover:text-[#FF4245] font-bold uppercase transition-colors text-sm"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          View all →
        </a>
      }
    >
      {/* Projects grid: 4 on wide, 2 on laptop, 1 on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}

interface Project {
  id: string;
  name: string;
  description: string;
  tech: string | null;
  github: string | null;
  image: string | null;
}

function ProjectCard({ project }: { project: Project }) {
  const isComingSoon = project.id === "04";

  return (
    <article className="group">
      {/* Image */}
      <div className={`relative aspect-square bg-[#0F1110] rounded-lg overflow-hidden mb-4 ${!isComingSoon ? "hover:scale-[1.02] transition-transform" : ""}`}>
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              backgroundImage:
                "linear-gradient(rgba(239, 43, 45, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(239, 43, 45, 0.15) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              border: "2px dashed #3a3a3a",
            }}
          >
            <span className="text-zinc-600 text-sm">Coming Soon</span>
          </div>
        )}
      </div>

      {/* Number, Title, Arrow */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="text-[#EF2B2D] font-bold text-sm mb-1" style={{ fontFamily: "var(--font-oswald)" }}>
            {project.id}
          </div>
          <h3 className="text-white font-bold text-lg leading-tight" style={{ fontFamily: "var(--font-oswald)" }}>
            {project.name}
          </h3>
        </div>
        
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-[#EF2B2D] transition-colors flex-shrink-0"
            aria-label={`View ${project.name} on GitHub`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        )}
      </div>
    </article>
  );
}
