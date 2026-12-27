"use client";

import { useState, useEffect, useRef } from "react";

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
  const [underlineStyle, setUnderlineStyle] = useState<{ left: number; width: number } | null>(null);
  const rafRef = useRef<number | null>(null);
  const clickedLinkRef = useRef<string | null>(null);
  const linksRef = useRef<Map<string, HTMLAnchorElement>>(new Map());

  // Calculate which section is active based on scroll position
  const calculateActiveSection = () => {
    const viewportHeight = window.innerHeight;
    const scrollY = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight;
    const detectionLine = viewportHeight * 0.35; // 35% down the viewport

    // At the very bottom, always highlight Contact
    if (scrollY + viewportHeight >= scrollHeight - 10) {
      return "#contact";
    }

    // In the hero section (before first section), highlight nothing
    const firstSection = document.getElementById("projects");
    if (firstSection && firstSection.getBoundingClientRect().top > detectionLine) {
      return "";
    }

    // Find the last section whose top has passed the detection line
    let lastPassedSection = "";
    for (const link of navLinks) {
      const sectionId = link.href.substring(1);
      const element = document.getElementById(sectionId);
      if (element) {
        const rect = element.getBoundingClientRect();
        // Section's top has passed the detection line
        if (rect.top <= detectionLine) {
          lastPassedSection = link.href;
        }
      }
    }

    return lastPassedSection;
  };

  // Update underline position based on active link
  const updateUnderlinePosition = (targetHref: string) => {
    if (!targetHref) {
      setUnderlineStyle(null);
      return;
    }

    const linkElement = linksRef.current.get(targetHref);
    if (linkElement) {
      const navContainer = linkElement.parentElement;
      if (navContainer) {
        const navRect = navContainer.getBoundingClientRect();
        const linkRect = linkElement.getBoundingClientRect();
        setUnderlineStyle({
          left: linkRect.left - navRect.left,
          width: linkRect.width,
        });
      }
    }
  };

  // Handle scroll with requestAnimationFrame
  const handleScroll = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      // Navbar visibility
      setScrolled(window.scrollY > 10);

      // Scroll progress
      const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / windowHeight) * 100;
      setScrollProgress(progress);

      // Don't update active section if user just clicked a link
      if (clickedLinkRef.current) {
        return;
      }

      // Active section detection
      const newActiveSection = calculateActiveSection();
      setActiveSection(newActiveSection);
      updateUnderlinePosition(newActiveSection);
    });
  };

  // Handle link click
  const handleLinkClick = (href: string) => {
    // Immediately move underline to clicked link
    setActiveSection(href);
    updateUnderlinePosition(href);
    
    // Prevent scroll-based updates for a short time
    clickedLinkRef.current = href;
    
    // Allow scroll-based updates after animation completes
    setTimeout(() => {
      clickedLinkRef.current = null;
    }, 1000);

    // Close mobile menu
    setMobileMenuOpen(false);
  };

  // Handle resize
  const handleResize = () => {
    if (activeSection) {
      updateUnderlinePosition(activeSection);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    
    // Recalculate on font load
    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (activeSection) {
          updateUnderlinePosition(activeSection);
        }
      });
    }

    handleScroll(); // Initial call

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [activeSection]);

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
            <div className="hidden lg:flex items-center gap-8 relative">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  ref={(el) => {
                    if (el) {
                      linksRef.current.set(link.href, el);
                    } else {
                      linksRef.current.delete(link.href);
                    }
                  }}
                  onClick={() => handleLinkClick(link.href)}
                  className={`relative text-[1.05rem] font-medium transition-colors hover:text-white focus:text-white focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] focus:ring-offset-2 focus:ring-offset-[#070707] rounded px-2 py-1 ${
                    activeSection === link.href ? "text-white" : "text-zinc-400"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              
              {/* Sliding red underline */}
              {underlineStyle && (
                <span
                  className="absolute bottom-0 h-0.5 bg-[#EF2B2D] transition-all duration-300 ease-out"
                  style={{
                    left: `${underlineStyle.left}px`,
                    width: `${underlineStyle.width}px`,
                  }}
                />
              )}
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
                onClick={() => handleLinkClick(link.href)}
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
