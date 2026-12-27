export interface ExperienceEntry {
  title: string;
  organization: string;
  period: string;
  location?: string;
  description: string;
  tags?: string[];
  roles?: {
    title: string;
    period: string;
    location?: string;
    description: string;
    tags?: string[];
  }[];
}

export const workExperience: ExperienceEntry[] = [
  {
    title: "Web Developer",
    organization: "Lavander Fields",
    period: "Sep 2026 - Present",
    description:
      "I build and maintain web pages, keeping them responsive, clear and easy to use.",
  },
  {
    title: "AI Intern (UX/UI)",
    organization: "FlyRank AI",
    period: "Jun 2026 - Present",
    location: "Internship",
    description:
      "I help design user interfaces and experiences, with a focus on usability and clean layouts for AI-related work.",
  },
];

export const leadershipExperience: ExperienceEntry[] = [
  {
    title: "Google Developer Groups on Campus PUP",
    organization: "Google Developer Groups on Campus PUP",
    period: "Aug 2026 - Present",
    description: "",
    roles: [
      {
        title: "Technical Documentation Officer",
        period: "Aug 2026 - Present",
        description:
          "I write and organize technical documents so the team's work is easy to follow and reuse.",
      },
      {
        title: "Cloud Specialist",
        period: "Nov 2025 - Present",
        location: "On-site",
        description:
          "I support cloud-related activities and help members learn about cloud computing and cloud applications.",
        tags: ["Cloud Computing", "Cloud Applications"],
      },
    ],
  },
  {
    title: "Usher Assistant Head",
    organization: "AWS Student Builder Group PUP",
    period: "Nov 2025 - Present",
    location: "Hybrid",
    description:
      "I help lead the usher team, welcoming attendees and keeping events organized.",
    tags: ["Communication", "Student Services"],
  },
  {
    title: "Assistant Director",
    organization: "Seekers Guild",
    period: "Oct 2025 - Present",
    location: "Hybrid",
    description:
      "I help direct the organization's plans, networking and strategy.",
    tags: ["Networking", "Strategy"],
  },
  {
    title: "Membership & Student Affairs Assistant Vice President",
    organization: "The Programmers' Guild (PUP TPG)",
    period: "Jul 2025 - Present",
    description:
      "I check in on the team, handle member support and keep morale high, so TPG stays humane and united.",
    tags: ["Student Services", "Personal Assistance"],
  },
];
