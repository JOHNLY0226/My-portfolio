export default function Skills() {
  const skillGroups = [
    {
      category: "Frontend",
      skills: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
      category: "Mobile",
      skills: ["React Native", "Expo"],
    },
    {
      category: "Data and cloud",
      skills: ["SQLite", "AWS Amplify"],
    },
  ];

  return (
    <section
      id="skills"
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

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section heading */}
        <h2
          className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-none tracking-tight text-white mb-16"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          Skills
        </h2>

        {/* Skill groups */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3
                className="text-2xl font-bold uppercase text-[#EF2B2D] mb-6"
                style={{ fontFamily: "var(--font-oswald)" }}
              >
                {group.category}
              </h3>
              <ul className="space-y-3">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-xl text-zinc-300 font-medium"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
