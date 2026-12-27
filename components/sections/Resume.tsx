"use client";

import { useState, useEffect } from "react";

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
    <section
      id="resume"
      className="relative min-h-screen py-20 overflow-hidden scroll-mt-16"
      style={{
        background: "#070707",
        paddingInline: "3%",
      }}
    >
      {/* Faint background grid */}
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
          className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-none tracking-tight text-white mb-16"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          Resume
        </h2>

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
      </div>

      {/* Popup */}
      {popupOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={closePopup}
          style={{
            background: "rgba(0, 0, 0, 0.9)",
            backdropFilter: "blur(8px)",
          }}
        >
          {/* Close button */}
          <button
            onClick={closePopup}
            className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center text-white hover:text-[#EF2B2D] focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] rounded-full bg-black/50 hover:bg-black/70 transition-colors z-50"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Resume content */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#0F1110] rounded-lg overflow-hidden flex flex-col"
            style={{
              maxWidth: typeof window !== "undefined" && window.innerWidth < 768 ? "94vw" : "80vw",
              maxHeight: "90vh",
              width: "100%",
            }}
          >
            {/* Action buttons */}
            <div className="flex gap-4 p-6 border-b border-[#241E1E]">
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

            {/* Scrollable resume pages */}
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
    </section>
  );
}
