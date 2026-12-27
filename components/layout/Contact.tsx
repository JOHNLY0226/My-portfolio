"use client";

export default function Contact() {
  const socialLinks = [
    {
      platform: "LinkedIn",
      handle: "johnlycarable",
      url: "https://www.linkedin.com/in/johnlycarable/",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
    },
    {
      platform: "GitHub",
      handle: "JOHNLY0226",
      url: "https://github.com/JOHNLY0226",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
    },
    {
      platform: "Facebook",
      handle: "mr.yaelga.oxy",
      url: "https://facebook.com/mr.yaelga.oxy",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
    },
    {
      platform: "Instagram",
      handle: "yampycakkeee",
      url: "https://www.instagram.com/yampycakkeee",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
        </svg>
      ),
    },
  ];

  return (
    <section
      id="contact"
      className="relative min-h-screen py-20 overflow-hidden scroll-mt-16"
      style={{ 
        background: "#070707",
        paddingInline: "3%",
      }}
    >
      {/* Thin top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-[#241E1E]" />

      {/* Faint background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(239, 43, 45, 0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(239, 43, 45, 0.28) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative z-10">
        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-16">
          {/* Left column */}
          <div className="flex flex-col justify-center">
            {/* Heading with red plus */}
            <div className="mb-6">
              <div className="flex items-start gap-4 mb-4">
                <span className="text-[#EF2B2D] text-4xl font-bold leading-none">+</span>
                <h2
                  className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-none tracking-tight text-white"
                  style={{ fontFamily: "var(--font-oswald)" }}
                >
                  LET'S WORK<br />TOGETHER
                </h2>
              </div>
            </div>

            <p className="text-xl text-zinc-400 mb-8 leading-relaxed max-w-xl">
              I'm open to new projects and collaborations. Let's build something great.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* LinkedIn CTA button */}
              <a
                href="https://www.linkedin.com/in/johnlycarable/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#EF2B2D] hover:bg-[#FF4245] text-white font-bold uppercase transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] focus:ring-offset-2 focus:ring-offset-[#070707]"
                style={{ fontFamily: "var(--font-oswald)" }}
              >
                Connect on LinkedIn
                <svg
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              {/* Download Resume button */}
              <a
                href="/resume/resume.pdf"
                download
                className="group inline-flex items-center justify-center gap-3 px-6 py-4 bg-transparent border-2 border-[#EF2B2D] hover:bg-[#EF2B2D] text-[#EF2B2D] hover:text-white font-bold uppercase transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EF2B2D] focus:ring-offset-2 focus:ring-offset-[#070707]"
                style={{ fontFamily: "var(--font-oswald)" }}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Resume
              </a>
            </div>
          </div>

          {/* Right column - Social links */}
          <div className="flex flex-col justify-center">
            {socialLinks.map((link, index) => (
              <div key={link.platform}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-6 transition-colors hover:text-[#EF2B2D] focus:outline-none focus:text-[#EF2B2D] focus:ring-2 focus:ring-[#EF2B2D] focus:ring-offset-2 focus:ring-offset-[#070707] rounded"
                >
                  <div className="flex items-center gap-4">
                    {/* Icon with red outline */}
                    <div className="w-12 h-12 rounded-full border-2 border-[#EF2B2D] flex items-center justify-center text-white group-hover:bg-[#EF2B2D] group-focus:bg-[#EF2B2D] transition-colors">
                      {link.icon}
                    </div>

                    {/* Platform and handle */}
                    <div>
                      <div
                        className="text-xl font-bold uppercase text-white"
                        style={{ fontFamily: "var(--font-oswald)" }}
                      >
                        {link.platform}
                      </div>
                      <div className="text-zinc-500">@{link.handle}</div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <svg
                    className="w-6 h-6 text-zinc-600 transition-transform group-hover:translate-x-2 group-hover:text-[#EF2B2D] group-focus:translate-x-2 group-focus:text-[#EF2B2D]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>

                {/* Divider (not after last item) */}
                {index < socialLinks.length - 1 && (
                  <div className="h-px bg-[#241E1E]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer copyright */}
        <p className="text-center text-zinc-500 text-sm">
          © 2026 Johnly Carable. All rights reserved.
        </p>
      </div>
    </section>
  );
}
