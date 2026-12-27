"use client";

import { useState, useEffect } from "react";
import Section from "../ui/Section";
import Portal from "../ui/Portal";
import { professionalCertifications, courses, eventsAndSeminars } from "@/data/achievements";

type TabType = "all" | "professional" | "courses" | "events";

export default function Certificates() {
  const [activeTab, setActiveTab] = useState<TabType>("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageError, setImageError] = useState<Record<string, boolean>>({});

  const allCertificates = [...professionalCertifications, ...courses, ...eventsAndSeminars];

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    // Lock page scroll
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    // Unlock page scroll
    document.body.style.overflow = "";
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? allCertificates.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === allCertificates.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!lightboxOpen) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") goToPrevious();
    if (e.key === "ArrowRight") goToNext();
  };

  // Handle keyboard events globally
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [lightboxOpen]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const shouldShowTab = (tab: TabType) => {
    if (tab === "professional") return professionalCertifications.length > 0;
    if (tab === "courses") return courses.length > 0;
    if (tab === "events") return eventsAndSeminars.length > 0;
    return true;
  };

  const shouldShowGroup = (group: string) => {
    if (activeTab === "all") return true;
    return activeTab === group;
  };

  return (
    <Section
      id="certificates"
      title="Certificates and events"
      className="scroll-mt-16"
    >
      <div onKeyDown={handleKeyDown}>
        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-12">
          {shouldShowTab("all") && (
            <button
              onClick={() => setActiveTab("all")}
              className={`px-6 py-3 font-bold uppercase transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] ${
                activeTab === "all"
                  ? "bg-[#EF2B2D] text-white"
                  : "bg-[#0F1110] text-zinc-400 hover:text-white border border-[#241E1E]"
              }`}
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              All
            </button>
          )}
          {shouldShowTab("professional") && (
            <button
              onClick={() => setActiveTab("professional")}
              className={`px-6 py-3 font-bold uppercase transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] ${
                activeTab === "professional"
                  ? "bg-[#EF2B2D] text-white"
                  : "bg-[#0F1110] text-zinc-400 hover:text-white border border-[#241E1E]"
              }`}
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              Professional
            </button>
          )}
          {shouldShowTab("courses") && (
            <button
              onClick={() => setActiveTab("courses")}
              className={`px-6 py-3 font-bold uppercase transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] ${
                activeTab === "courses"
                  ? "bg-[#EF2B2D] text-white"
                  : "bg-[#0F1110] text-zinc-400 hover:text-white border border-[#241E1E]"
              }`}
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              Courses
            </button>
          )}
          {shouldShowTab("events") && (
            <button
              onClick={() => setActiveTab("events")}
              className={`px-6 py-3 font-bold uppercase transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] ${
                activeTab === "events"
                  ? "bg-[#EF2B2D] text-white"
                  : "bg-[#0F1110] text-zinc-400 hover:text-white border border-[#241E1E]"
              }`}
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              Events
            </button>
          )}
        </div>

        {/* Professional Certifications */}
        {shouldShowGroup("professional") && professionalCertifications.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <h3
                className="text-3xl font-bold uppercase text-[#EF2B2D]"
                style={{ fontFamily: "var(--font-oswald)" }}
              >
                Professional Certifications
              </h3>
              <span className="px-3 py-1 bg-[#EF2B2D]/20 text-[#EF2B2D] font-bold rounded-full text-sm">
                {professionalCertifications.length}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {professionalCertifications.map((cert, index) => (
                <CertificateCard
                  key={cert.id}
                  cert={cert}
                  index={index}
                  badgeText="Certified"
                  badgeColor="bg-[#EF2B2D]"
                  borderColor="border-[#EF2B2D]"
                  imageError={imageError}
                  setImageError={setImageError}
                  openLightbox={openLightbox}
                />
              ))}
            </div>
          </div>
        )}

        {/* Courses */}
        {shouldShowGroup("courses") && courses.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <h3
                className="text-3xl font-bold uppercase text-[#EF2B2D]"
                style={{ fontFamily: "var(--font-oswald)" }}
              >
                Courses
              </h3>
              <span className="px-3 py-1 bg-[#EF2B2D]/20 text-[#EF2B2D] font-bold rounded-full text-sm">
                {courses.length}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {courses.map((cert, index) => (
                <CertificateCard
                  key={cert.id}
                  cert={cert}
                  index={professionalCertifications.length + index}
                  badgeText="Course"
                  badgeColor="bg-white text-black"
                  borderColor="border-white"
                  imageError={imageError}
                  setImageError={setImageError}
                  openLightbox={openLightbox}
                />
              ))}
            </div>
          </div>
        )}

        {/* Events and Seminars - Hidden until entries are added */}
        {shouldShowGroup("events") && eventsAndSeminars.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <h3
                className="text-3xl font-bold uppercase text-[#EF2B2D]"
                style={{ fontFamily: "var(--font-oswald)" }}
              >
                Events and Seminars
              </h3>
              <span className="px-3 py-1 bg-[#EF2B2D]/20 text-[#EF2B2D] font-bold rounded-full text-sm">
                {eventsAndSeminars.length}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {eventsAndSeminars.map((cert, index) => (
                <CertificateCard
                  key={cert.id}
                  cert={cert}
                  index={professionalCertifications.length + courses.length + index}
                  badgeText="Event"
                  badgeColor="bg-zinc-600"
                  borderColor="border-zinc-600"
                  imageError={imageError}
                  setImageError={setImageError}
                  openLightbox={openLightbox}
                  compact
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox with Portal */}
      {lightboxOpen && (
        <Portal>
          <div
            className="fixed inset-0 flex items-center justify-center p-4"
            onClick={closeLightbox}
            style={{
              zIndex: 9999,
              background: "rgba(0, 0, 0, 0.9)",
              backdropFilter: "blur(8px)",
            }}
          >
            {/* Navigation buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="absolute left-4 w-12 h-12 flex items-center justify-center text-white hover:text-[#EF2B2D] focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] rounded-full bg-black/50 hover:bg-black/70 transition-colors"
              style={{ zIndex: 10001 }}
              aria-label="Previous"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-4 w-12 h-12 flex items-center justify-center text-white hover:text-[#EF2B2D] focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] rounded-full bg-black/50 hover:bg-black/70 transition-colors"
              style={{ zIndex: 10001 }}
              aria-label="Next"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Modal container - max height 90dvh */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-[#0F1110] rounded-lg overflow-hidden flex flex-col"
              style={{
                maxWidth: "min(1200px, 90vw)",
                maxHeight: "90dvh",
                width: "100%",
              }}
            >
              {/* Title bar with close button - always visible */}
              <div className="flex items-center justify-between p-4 border-b border-[#241E1E] flex-shrink-0">
                <div>
                  <h3
                    className="text-xl font-bold uppercase text-white"
                    style={{ fontFamily: "var(--font-oswald)" }}
                  >
                    {allCertificates[currentIndex]?.title}
                  </h3>
                  {allCertificates[currentIndex]?.organization && (
                    <p className="text-zinc-400 text-sm mt-1">
                      {allCertificates[currentIndex].organization}
                      {allCertificates[currentIndex].date && ` • ${allCertificates[currentIndex].date}`}
                    </p>
                  )}
                </div>
                <button
                  onClick={closeLightbox}
                  className="w-10 h-10 flex items-center justify-center text-white hover:text-[#EF2B2D] focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] rounded-full hover:bg-black/30 transition-colors flex-shrink-0 ml-4"
                  aria-label="Close"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Image container - scrollable if needed but image should fit with contain */}
              <div className="flex-1 overflow-auto p-6 flex items-center justify-center bg-zinc-950">
                {allCertificates[currentIndex]?.image && !imageError[allCertificates[currentIndex].id] ? (
                  <img
                    src={allCertificates[currentIndex].image}
                    alt={allCertificates[currentIndex].title}
                    className="max-w-full max-h-full w-auto h-auto"
                    style={{ objectFit: "contain" }}
                    onError={() => setImageError({ ...imageError, [allCertificates[currentIndex].id]: true })}
                  />
                ) : (
                  <div className="p-12 text-center">
                    <p className="text-zinc-400">Image not available</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Portal>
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
    </Section>
  );
}

interface CertificateCardProps {
  cert: any;
  index: number;
  badgeText: string;
  badgeColor: string;
  borderColor: string;
  imageError: Record<string, boolean>;
  setImageError: (errors: Record<string, boolean>) => void;
  openLightbox: (index: number) => void;
  compact?: boolean;
}

function CertificateCard({
  cert,
  index,
  badgeText,
  badgeColor,
  borderColor,
  imageError,
  setImageError,
  openLightbox,
  compact = false,
}: CertificateCardProps) {
  return (
    <button
      onClick={() => openLightbox(index)}
      className={`relative bg-[#0F1110] border-2 ${borderColor} rounded-lg overflow-hidden hover:border-[#FF4245] transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] focus:ring-offset-2 focus:ring-offset-[#070707] text-left group`}
    >
      {/* Badge */}
      <div className={`absolute top-4 right-4 z-10 px-3 py-1 ${badgeColor} text-xs font-bold uppercase rounded-full`}>
        {badgeText}
      </div>

      {/* Image */}
      {cert.image && !imageError[cert.id] ? (
        <div className={`${compact ? "aspect-[4/3]" : "aspect-[16/10]"} overflow-hidden bg-[#070707]`}>
          <img
            src={cert.image}
            alt={cert.title}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            onError={() => setImageError({ ...imageError, [cert.id]: true })}
          />
        </div>
      ) : (
        <div className={`${compact ? "aspect-[4/3]" : "aspect-[16/10]"} bg-[#070707] flex items-center justify-center p-8`}>
          <p
            className={`${compact ? "text-lg" : "text-2xl"} font-bold uppercase text-center text-[#EF2B2D]`}
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            {cert.title}
          </p>
        </div>
      )}

      {/* Content */}
      <div className={compact ? "p-4" : "p-6"}>
        <h4
          className={`${compact ? "text-lg" : "text-xl"} font-bold uppercase text-white mb-2`}
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          {cert.title}
          {cert.code && <span className="text-[#EF2B2D] ml-2">({cert.code})</span>}
        </h4>

        {cert.organization && <p className="text-zinc-400 mb-1">{cert.organization}</p>}
        {cert.date && <p className="text-sm text-zinc-500 mb-3">{cert.date}</p>}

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
            {cert.tags.map((tag: string) => (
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
  );
}
