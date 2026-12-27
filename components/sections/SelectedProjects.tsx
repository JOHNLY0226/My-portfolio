"use client";

import { useEffect, useRef } from "react";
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
      {/* Projects grid: 1 col mobile, 2 cols laptop, 4 cols wide */}
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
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

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const isComingSoon = project.id === "04";

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            card.classList.add("project-card-visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  // Cursor spotlight effect
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isComingSoon) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <article
      ref={cardRef}
      className={`project-card ${isComingSoon ? "project-card-no-hover" : ""}`}
      style={{ "--stagger": index } as React.CSSProperties}
      onMouseMove={handleMouseMove}
    >
      {/* Image box - same size for all cards */}
      <div className="project-card-image">
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            className="project-card-img"
          />
        ) : (
          <div className="project-card-placeholder">
            <span className="text-zinc-600 text-sm">Coming Soon</span>
          </div>
        )}
      </div>

      {/* Content below image */}
      <div className="project-card-content">
        <div className="project-card-header">
          <div className="project-card-number">{project.id}</div>
          <h3 className="project-card-title">{project.name}</h3>
        </div>

        <p className="project-card-description">{project.description}</p>

        <div className="project-card-footer">
          {project.tech && (
            <span className="project-card-tech">{project.tech}</span>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card-link"
              aria-label={`View ${project.name} on GitHub`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
