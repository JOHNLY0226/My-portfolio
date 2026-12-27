"use client";

import { useEffect, useState, useRef } from "react";
import Section from "../ui/Section";
import { workExperience, leadershipExperience } from "@/data/experience";

const quotes = [
  "Good work is not just what you build, but who you build it with.",
  "Lead by helping others move forward.",
  "Stay curious. Every bug teaches something.",
  "Small steps, shipped often, become big things.",
];

export default function Experience() {
  const [typedText, setTypedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [laptopVisible, setLaptopVisible] = useState(false);
  const [lidOpen, setLidOpen] = useState(false);
  
  const sectionRef = useRef<HTMLElement>(null);

  const codeText = `const developer = {\n  name: "Johnly Carable",\n  role: "Full-Stack Developer"\n};`;

  // Laptop opening and typing animation
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    if (prefersReducedMotion) {
      setLaptopVisible(true);
      setLidOpen(true);
      setTypedText(codeText);
      setShowCursor(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Reset and replay animation
            setLaptopVisible(false);
            setLidOpen(false);
            setTypedText("");
            setShowCursor(true);

            // Laptop appears
            setTimeout(() => setLaptopVisible(true), 100);
            
            // Lid opens
            setTimeout(() => setLidOpen(true), 400);
            
            // Start typing after lid opens
            setTimeout(() => {
              let index = 0;
              const typingSpeed = 50;

              const typeInterval = setInterval(() => {
                if (index < codeText.length) {
                  setTypedText(codeText.slice(0, index + 1));
                  index++;
                } else {
                  clearInterval(typeInterval);
                }
              }, typingSpeed);
            }, 900);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Cursor blink
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);

    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <Section id="experience" title="Experience" disableFadeUp>
      <div className="experience-layout" ref={sectionRef as any}>
        {/* Left column: Timelines (65%) */}
        <div className="experience-timeline">
          {/* Work Section */}
          <div className="mb-16">
            <h3
              className="text-3xl font-bold uppercase text-[#EF2B2D] mb-8"
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              Work
            </h3>

            {/* Vertical timeline */}
            <div className="relative">
              {/* Red vertical line */}
              <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-[#EF2B2D]" />

              {/* Timeline items */}
              <div className="space-y-12 pl-8 md:pl-20">
                {workExperience.map((exp, index) => (
                  <div key={index} className="relative">
                    {/* Red dot */}
                    <div className="absolute -left-[31px] md:-left-[47px] top-2 w-3 h-3 rounded-full bg-[#EF2B2D] border-4 border-[#070707]" />

                    <div className="bg-[#0F1110] border border-[#241E1E] rounded-lg p-6 hover:border-[#EF2B2D] transition-colors focus-within:border-[#EF2B2D]">
                      <div className="mb-2">
                        <h4
                          className="text-2xl font-bold uppercase text-white mb-1"
                          style={{ fontFamily: "var(--font-oswald)" }}
                        >
                          {exp.title}
                        </h4>
                        <p className="text-[1.125rem] text-[#EF2B2D] font-medium">
                          {exp.organization}
                        </p>
                      </div>

                      <p className="text-[0.875rem] text-zinc-500 mb-4">
                        {exp.period}
                        {exp.location && ` • ${exp.location}`}
                      </p>

                      <p className="text-[1rem] text-zinc-400 leading-relaxed">
                        {exp.description}
                      </p>

                      {exp.tags && exp.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {exp.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 text-xs font-medium text-[#EF2B2D] bg-[#EF2B2D]/10 rounded-full border border-[#EF2B2D]/30"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leadership and Organizations Section */}
          <div className="mb-16">
            <h3
              className="text-3xl font-bold uppercase text-[#EF2B2D] mb-8"
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              Leadership and organizations
            </h3>

            {/* Vertical timeline */}
            <div className="relative">
              {/* Red vertical line */}
              <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-[#EF2B2D]" />

              {/* Timeline items */}
              <div className="space-y-12 pl-8 md:pl-20">
                {leadershipExperience.map((exp, index) => (
                  <div key={index} className="relative">
                    {/* Red dot */}
                    <div className="absolute -left-[31px] md:-left-[47px] top-2 w-3 h-3 rounded-full bg-[#EF2B2D] border-4 border-[#070707]" />

                    <div className="bg-[#0F1110] border border-[#241E1E] rounded-lg p-6 hover:border-[#EF2B2D] transition-colors focus-within:border-[#EF2B2D]">
                      {/* Multiple roles in same organization */}
                      {exp.roles && exp.roles.length > 0 ? (
                        <>
                          <h4
                            className="text-2xl font-bold uppercase text-white mb-6"
                            style={{ fontFamily: "var(--font-oswald)" }}
                          >
                            {exp.organization}
                          </h4>

                          {exp.roles.map((role, roleIndex) => (
                            <div
                              key={roleIndex}
                              className={roleIndex > 0 ? "mt-6 pt-6 border-t border-[#241E1E]" : ""}
                            >
                              <div className="mb-2">
                                <p className="text-[1.125rem] text-[#EF2B2D] font-medium">
                                  {role.title}
                                </p>
                              </div>

                              <p className="text-[0.875rem] text-zinc-500 mb-3">
                                {role.period}
                                {role.location && ` • ${role.location}`}
                              </p>

                              <p className="text-[1rem] text-zinc-400 leading-relaxed">
                                {role.description}
                              </p>

                              {role.tags && role.tags.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-3">
                                  {role.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="px-3 py-1 text-xs font-medium text-[#EF2B2D] bg-[#EF2B2D]/10 rounded-full border border-[#EF2B2D]/30"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </>
                      ) : (
                        <>
                          <div className="mb-2">
                            <h4
                              className="text-2xl font-bold uppercase text-white mb-1"
                              style={{ fontFamily: "var(--font-oswald)" }}
                            >
                              {exp.title}
                            </h4>
                            <p className="text-[1.125rem] text-[#EF2B2D] font-medium">
                              {exp.organization}
                            </p>
                          </div>

                          <p className="text-[0.875rem] text-zinc-500 mb-4">
                            {exp.period}
                            {exp.location && ` • ${exp.location}`}
                          </p>

                          <p className="text-[1rem] text-zinc-400 leading-relaxed">
                            {exp.description}
                          </p>

                          {exp.tags && exp.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-4">
                              {exp.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-3 py-1 text-xs font-medium text-[#EF2B2D] bg-[#EF2B2D]/10 rounded-full border border-[#EF2B2D]/30"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Quote cards and laptop (35%) */}
        <div 
          className="experience-panel experience-panel-sticky"
        >
          {/* Quote cards - multiple stacked */}
          {quotes.map((quote, index) => (
            <div 
              key={index}
              className="quote-card"
            >
              <svg className="quote-mark" viewBox="0 0 50 50" fill="currentColor">
                <path d="M5 20c0-8.837 7.163-16 16-16v8c-4.418 0-8 3.582-8 8v2h8v18H5V20zm24 0c0-8.837 7.163-16 16-16v8c-4.418 0-8 3.582-8 8v2h8v18H29V20z" />
              </svg>
              <p className="quote-text">
                {quote}
              </p>
              <p className="quote-author">— Johnly</p>
            </div>
          ))}

          {/* CSS Laptop with opening animation */}
          <div className={`css-laptop ${laptopVisible ? "laptop-visible" : ""} ${lidOpen ? "laptop-lid-open" : ""}`}>
            {/* Laptop screen */}
            <div className="laptop-screen">
              {/* Window header */}
              <div className="laptop-header">
                <div className="laptop-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="laptop-title">editor.js</span>
              </div>
              {/* Code editor */}
              <div className="laptop-code">
                <pre><code>{typedText}{showCursor && <span className="cursor">|</span>}</code></pre>
              </div>
            </div>
            {/* Laptop base */}
            <div className="laptop-base"></div>
          </div>
        </div>
      </div>
    </Section>
  );
}
