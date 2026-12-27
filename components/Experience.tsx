import { workExperience, leadershipExperience } from "@/data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative min-h-screen py-20 px-6 md:px-12 overflow-hidden scroll-mt-16"
      style={{ background: "#070707" }}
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

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section heading */}
        <h2
          className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-none tracking-tight text-white mb-16"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          Experience
        </h2>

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
                      <p className="text-lg text-[#EF2B2D] font-medium">
                        {exp.organization}
                      </p>
                    </div>

                    <p className="text-sm text-zinc-500 mb-4">
                      {exp.period}
                      {exp.location && ` • ${exp.location}`}
                    </p>

                    <p className="text-zinc-400 leading-relaxed">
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
                              <p className="text-lg text-[#EF2B2D] font-medium">
                                {role.title}
                              </p>
                            </div>

                            <p className="text-sm text-zinc-500 mb-3">
                              {role.period}
                              {role.location && ` • ${role.location}`}
                            </p>

                            <p className="text-zinc-400 leading-relaxed">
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
                          <p className="text-lg text-[#EF2B2D] font-medium">
                            {exp.organization}
                          </p>
                        </div>

                        <p className="text-sm text-zinc-500 mb-4">
                          {exp.period}
                          {exp.location && ` • ${exp.location}`}
                        </p>

                        <p className="text-zinc-400 leading-relaxed">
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
    </section>
  );
}
