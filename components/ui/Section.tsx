"use client";

import { ReactNode, useEffect, useRef } from "react";

interface SectionProps {
  id: string;
  title: string;
  titleRight?: ReactNode;
  children: ReactNode;
  className?: string;
  disableFadeUp?: boolean;
}

export default function Section({ id, title, titleRight, children, className = "", disableFadeUp = false }: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (disableFadeUp || id === "projects") return;

    const section = sectionRef.current;
    if (!section) return;

    section.classList.add("fade-up-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [disableFadeUp, id]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative py-20 scroll-mt-16 ${className}`}
      style={{
        paddingInline: "3%",
      }}
    >
      {/* Thin top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-[#241E1E]" />

      {/* Heading with line */}
      <div className="relative mb-12 flex items-center gap-4 md:gap-8">
        <h2
          className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold uppercase leading-tight tracking-tight text-white flex-shrink-0"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          {title}
        </h2>
        
        {/* Thin line extending to the right */}
        <div className="flex-1 h-px bg-[#241E1E] min-w-[2rem]" />
        
        {/* Optional content on the right of the line */}
        {titleRight && <div className="flex-shrink-0">{titleRight}</div>}
      </div>

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
