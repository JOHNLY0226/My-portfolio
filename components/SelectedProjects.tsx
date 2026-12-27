"use client";

import { useState } from "react";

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
    <section
      id="projects"
      className="relative min-h-screen py-20 px-6 md:px-12 overflow-hidden"
      style={{
        scrollBehavior: "smooth",
        background: "#070707",
      }}
    >
      {/* Faint background grid matching hero */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(239, 43, 45, 0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(239, 43, 45, 0.28) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section heading */}
        <h2
          className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-none tracking-tight text-white mb-12"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          Selected Projects
        </h2>

        {/* Projects grid: 2x2 on desktop, 1 column on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* View all link */}
        <div className="text-center">
          <a
            href="https://github.com/JOHNLY0226"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-lg font-medium text-[#EF2B2D] hover:text-[#FF4245] transition-colors"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            View all on GitHub →
          </a>
        </div>
      </div>

      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          #projects {
            scroll-behavior: auto;
          }
        }
      `}</style>
    </section>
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
  const [imageError, setImageError] = useState(false);
  const isComingSoon = project.id === "04";

  return (
    <article
      className={`group relative bg-[#0F1110] rounded-lg overflow-hidden transition-all duration-300 ${
        !isComingSoon
          ? "hover:border-[#EF2B2D] focus-within:border-[#EF2B2D]"
          : ""
      }`}
      style={{
        border: isComingSoon ? "2px dashed #3a3a3a" : "1px solid #241E1E",
      }}
    >
      {/* Project number badge */}
      <div
        className="absolute top-4 left-4 z-10 text-6xl font-bold opacity-20"
        style={{ fontFamily: "var(--font-oswald)", color: "#EF2B2D" }}
      >
        {project.id}
      </div>

      {/* Image container */}
      <div
        className={`relative w-full aspect-video bg-[#070707] overflow-hidden ${
          !isComingSoon ? "group-hover:scale-105 transition-transform duration-300" : ""
        }`}
      >
        {project.image && !imageError ? (
          <img
            src={project.image}
            alt={`${project.name} screenshot`}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : isComingSoon ? (
          // Coming soon placeholder with faint grid
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(239, 43, 45, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(239, 43, 45, 0.15) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        ) : (
          // Missing image fallback
          <div className="w-full h-full bg-[#070707]" />
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3
          className="text-2xl font-bold uppercase mb-2 text-white"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          {project.name}
        </h3>

        <p className="text-zinc-400 text-sm mb-4 leading-relaxed">
          {project.description}
        </p>

        {project.tech && (
          <div className="mb-4">
            <span className="inline-block px-3 py-1 text-xs font-medium text-[#EF2B2D] bg-[#EF2B2D]/10 rounded-full border border-[#EF2B2D]/30">
              {project.tech}
            </span>
          </div>
        )}

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-[#EF2B2D] transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            View on GitHub
          </a>
        )}
      </div>
    </article>
  );
}
