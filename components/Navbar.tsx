"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Certificates", href: "#certificates" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Navbar visibility - invisible at top, fades in on scroll
      setScrolled(window.scrollY > 10);

      // Scroll progress
      const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / windowHeight) * 100;
      setScrollProgress(progress);

      // Active section detection
      const sections = navLinks.map((link) => link.href.substring(1));

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(`#${sectionId}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Gradient backdrop - doesn't block clicks */}
      <div
        className={`fixed top-0 left-0 right-0 z-40 pointer-events-none transition-opacity duration-500 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
        style={{
          height: "140px",
          background: "linear-gradient(to bottom, #070707 0%, rgba(7, 7, 7, 0.95) 40%, transparent 100%)",
        }}
      />

      <nav className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <div
          className={`transition-opacity duration-500 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
          style={{ paddingInline: "3%" }}
        >
          <div className="flex items-center justify-between h-20 pointer-events-auto">
            {/* Logo/Name */}
            <a
              href="#"
              className="text-[1.5rem] font-bold uppercase text-white hover:text-[#EF2B2D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] focus:ring-offset-2 focus:ring-offset-[#070707] rounded px-2 py-1"
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              Johnly Carable
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative text-[1.05rem] font-medium transition-colors hover:text-white focus:text-white focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] focus:ring-offset-2 focus:ring-offset-[#070707] rounded px-2 py-1 ${
                    activeSection === link.href ? "text-white" : "text-zinc-400"
                  }`}
                >
                  {link.name}
                  {/* Sliding red underline */}
                  {activeSection === link.href && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#EF2B2D]" />
                  )}
                </a>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden text-white focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] rounded p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Scroll progress bar at very top */}
        <div
          className="absolute top-0 left-0 h-0.5 bg-[#EF2B2D] transition-all duration-100 pointer-events-none"
          style={{ width: `${scrollProgress}%` }}
        />
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#070707] flex flex-col items-center justify-center lg:hidden pointer-events-auto">
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-5xl font-bold uppercase text-white hover:text-[#EF2B2D] transition-colors focus:outline-none focus:text-[#EF2B2D]"
                style={{ fontFamily: "var(--font-oswald)" }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}

      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          nav,
          nav *,
          div {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </>
  );
}
