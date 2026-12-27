"use client";

import { useState, useEffect } from "react";
import Section from "../ui/Section";
import Portal from "../ui/Portal";

export default function Resume() {
  const [popupOpen, setPopupOpen] = useState(false);

  const openPopup = () => {
    setPopupOpen(true);
    // Lock page scroll
    document.body.style.overflow = "hidden";
  };

  const closePopup = () => {
    setPopupOpen(false);
    // Unlock page scroll
    document.body.style.overflow = "";
  };

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (popupOpen && e.key === "Escape") {
        closePopup();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [popupOpen]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <Section
      id="resume"
      title="Resume"
      titleRight={
        <a
          href="/resume/resume.pdf"
          download
          className="text-[#EF2B2D] hover:text-[#FF4245] font-bold uppercase transition-colors text-sm"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          Download →
        </a>
      }
      className="scroll-mt-16"
    >
      {/* Preview card */}
      <div className="max-w-2xl mx-auto">
        <button
          onClick={openPopup}
          className="group relative w-full bg-[#0F1110] border-2 border-[#241E1E] rounded-lg overflow-hidden hover:border-[#EF2B2D] transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] focus:ring-offset-2 focus:ring-offset-[#070707]"
        >
          {/* Preview image */}
          <div className="relative aspect-[8.5/11] overflow-hidden bg-[#070707]">
            <img
              src="/resume/resume-1.png"
              alt="Resume preview"
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="text-center">
                <svg
                  className="w-16 h-16 text-white mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <p
                  className="text-xl font-bold uppercase text-white"
                  style={{ fontFamily: "var(--font-oswald)" }}
                >
                  Tap to view
                </p>
              </div>
            </div>
          </div>

          {/* Card footer */}
          <div className="p-6 text-center">
            <p className="text-zinc-400">Click to view full resume</p>
          </div>
        </button>
      </div>

      {/* Popup with Portal */}
      {popupOpen && (
        <Portal>
          <div
            className="fixed inset-0 flex items-center justify-center p-4"
            onClick={closePopup}
            style={{
              zIndex: 9999,
              background: "rgba(0, 0, 0, 0.9)",
              backdropFilter: "blur(8px)",
            }}
          >
            {/* Modal container - max height 90dvh */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-[#0F1110] rounded-lg overflow-hidden flex flex-col"
              style={{
                maxWidth: "min(900px, 90vw)",
                maxHeight: "90dvh",
                width: "100%",
              }}
            >
              {/* Title bar with close button - always visible */}
              <div className="flex items-center justify-between p-4 border-b border-[#241E1E] flex-shrink-0">
                <h3
                  className="text-xl font-bold uppercase text-white"
                  style={{ fontFamily: "var(--font-oswald)" }}
                >
                  Resume
                </h3>
                <button
                  onClick={closePopup}
                  className="w-10 h-10 flex items-center justify-center text-white hover:text-[#EF2B2D] focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] rounded-full hover:bg-black/30 transition-colors"
                  aria-label="Close"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Action buttons */}
              <div className="flex gap-4 p-4 border-b border-[#241E1E] flex-shrink-0">
                <a
                  href="/resume/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-3 px-6 py-3 bg-[#EF2B2D] hover:bg-[#FF4245] text-white font-bold uppercase transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EF2B2D]"
                  style={{ fontFamily: "var(--font-oswald)" }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Open PDF
                </a>
                <a
                  href="/resume/resume.pdf"
                  download
                  className="flex-1 inline-flex items-center justify-center gap-3 px-6 py-3 bg-transparent border-2 border-[#EF2B2D] hover:bg-[#EF2B2D] text-[#EF2B2D] hover:text-white font-bold uppercase transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EF2B2D]"
                  style={{ fontFamily: "var(--font-oswald)" }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download
                </a>
              </div>

              {/* Scrollable resume pages - only this scrolls */}
              <div className="overflow-y-auto flex-1 p-6 space-y-6">
                <div className="bg-white rounded-lg overflow-hidden">
                  <img
                    src="/resume/resume-1.png"
                    alt="Resume page 1"
                    className="w-full h-auto"
                  />
                </div>
                <div className="bg-white rounded-lg overflow-hidden">
                  <img
                    src="/resume/resume-2.png"
                    alt="Resume page 2"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </Portal>
      )}

      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          button,
          img,
          div,
          a {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </Section>
  );
}
