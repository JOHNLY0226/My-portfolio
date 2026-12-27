"use client";

import { useState } from "react";
import { professionalCertifications, eventsAndSeminars } from "@/data/achievements";

export default function Certificates() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageError, setImageError] = useState<Record<string, boolean>>({});

  const allCertificates = [...professionalCertifications, ...eventsAndSeminars];

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? allCertificates.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === allCertificates.length - 1 ? 0 : prev + 1));
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!lightboxOpen) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") goToPrevious();
    if (e.key === "ArrowRight") goToNext();
  };

  return (
    <section
      id="certificates"
      className="relative min-h-screen py-20 overflow-hidden scroll-mt-16"
      style={{
        background: "#070707",
        paddingInline: "3%",
      }}
      onKeyDown={handleKeyDown}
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
          Certificates and events
        </h2>

        {/* Professional Certifications */}
        <div className="mb-16">
          <h3
            className="text-3xl font-bold uppercase text-[#EF2B2D] mb-8"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            Professional Certifications
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {professionalCertifications.map((cert, index) => (
              <button
                key={cert.id}
                onClick={() => openLightbox(index)}
                className="relative bg-[#0F1110] border-2 border-[#EF2B2D] rounded-lg overflow-hidden hover:border-[#FF4245] transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] focus:ring-offset-2 focus:ring-offset-[#070707] text-left group"
              >
                {/* Certified badge */}
                <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-[#EF2B2D] text-white text-xs font-bold uppercase rounded-full">
                  Certified
                </div>

                {/* Image */}
                {cert.image && !imageError[cert.id] ? (
                  <div className="aspect-[16/10] overflow-hidden bg-[#070707]">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      onError={() => setImageError({ ...imageError, [cert.id]: true })}
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/10] bg-[#070707] flex items-center justify-center p-8">
                    <p
                      className="text-2xl font-bold uppercase text-center text-[#EF2B2D]"
                      style={{ fontFamily: "var(--font-oswald)" }}
                    >
                      {cert.title}
                    </p>
                  </div>
                )}

                {/* Content */}
                <div className="p-6">
                  <h4
                    className="text-xl font-bold uppercase text-white mb-2"
                    style={{ fontFamily: "var(--font-oswald)" }}
                  >
                    {cert.title}
                    {cert.code && <span className="text-[#EF2B2D] ml-2">({cert.code})</span>}
                  </h4>

                  <p className="text-zinc-400 mb-1">{cert.organization}</p>
                  <p className="text-sm text-zinc-500 mb-3">{cert.date}</p>

                  {cert.verifyLink && (
                    <a
                      href={cert.verifyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#EF2B2D] hover:text-[#FF4245] transition-colors mb-3"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Verify
                    </a>
                  )}

                  {cert.tags && cert.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {cert.tags.map((tag) => (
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
              </button>
            ))}
          </div>
        </div>

        {/* Events and Seminars - Hidden until entries are added */}
        {eventsAndSeminars.length > 0 && (
          <div className="mb-16">
            <h3
              className="text-3xl font-bold uppercase text-[#EF2B2D] mb-8"
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              Events and Seminars
            </h3>
            {/* Will be implemented when entries are added */}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
          style={{
            background: "rgba(0, 0, 0, 0.9)",
            backdropFilter: "blur(8px)",
          }}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center text-white hover:text-[#EF2B2D] focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] rounded-full bg-black/50 hover:bg-black/70 transition-colors z-50"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Previous button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-4 w-12 h-12 flex items-center justify-center text-white hover:text-[#EF2B2D] focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] rounded-full bg-black/50 hover:bg-black/70 transition-colors z-50"
            aria-label="Previous"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Next button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-4 w-12 h-12 flex items-center justify-center text-white hover:text-[#EF2B2D] focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] rounded-full bg-black/50 hover:bg-black/70 transition-colors z-50"
            aria-label="Next"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Certificate content */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#0F1110] rounded-lg overflow-hidden max-w-[80vw] max-h-[85vh] md:max-w-[80vw] w-full"
            style={{
              maxWidth: window.innerWidth < 768 ? "94vw" : "80vw",
            }}
          >
            {allCertificates[currentIndex]?.image && !imageError[allCertificates[currentIndex].id] ? (
              <div className="relative">
                <img
                  src={allCertificates[currentIndex].image}
                  alt={allCertificates[currentIndex].title}
                  className="w-full h-auto max-h-[75vh] object-contain"
                />
                <div className="p-6 bg-[#0F1110]">
                  <h3
                    className="text-2xl font-bold uppercase text-white"
                    style={{ fontFamily: "var(--font-oswald)" }}
                  >
                    {allCertificates[currentIndex].title}
                  </h3>
                  <p className="text-zinc-400 mt-2">
                    {allCertificates[currentIndex].organization} • {allCertificates[currentIndex].date}
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center">
                <h3
                  className="text-3xl font-bold uppercase text-white mb-4"
                  style={{ fontFamily: "var(--font-oswald)" }}
                >
                  {allCertificates[currentIndex]?.title}
                </h3>
                <p className="text-zinc-400">
                  {allCertificates[currentIndex]?.organization} • {allCertificates[currentIndex]?.date}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          button,
          img,
          div {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
