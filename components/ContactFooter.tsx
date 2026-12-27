"use client";

import ElectricBorder from "./ui/electric-border";

export default function ContactFooter() {
  return (
    <section id="contact" className="relative min-h-screen flex items-center justify-center px-6 py-20 md:px-12 scroll-mt-16">
      <div className="w-full max-w-4xl">
        {/* Contact CTA with ElectricBorder */}
        <ElectricBorder color="#EF2B2D" className="w-full" borderWidth={2} speed={4}>
          <div className="bg-[#0F1110] border border-[#241E1E] rounded-lg p-8 md:p-12">
            <h2 
              className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-none tracking-tight text-white mb-6"
              style={{ fontFamily: 'var(--font-oswald)' }}
            >
              LET'S WORK<br/>TOGETHER
            </h2>
            
            <p className="text-lg md:text-xl text-zinc-400 mb-8 max-w-xl">
              Have a project in mind? Let's discuss how we can bring your vision to life with modern web technologies.
            </p>
            
            {/* Contact Info Placeholder */}
            <div className="flex flex-col gap-4">
              <a 
                href="mailto:contact@example.com" 
                className="text-red-500 hover:text-red-400 transition-colors text-lg font-medium"
              >
                contact@example.com
              </a>
              <a 
                href="https://github.com/JOHNLY0226" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-red-500 hover:text-red-400 transition-colors text-lg font-medium"
              >
                GitHub
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-red-500 hover:text-red-400 transition-colors text-lg font-medium"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </ElectricBorder>
        
        {/* Footer note */}
        <p className="text-center text-zinc-500 text-sm mt-8">
          © 2026 Johnly Carable. All rights reserved.
        </p>
      </div>
    </section>
  );
}
