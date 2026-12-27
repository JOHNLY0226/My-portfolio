export interface Certificate {
  id: string;
  title: string;
  code?: string;
  organization: string;
  date: string;
  image?: string;
  tags?: string[];
  group: "professional" | "course" | "event";
  category?: "Course" | "Seminar" | "Workshop" | "Hackathon";
  verifyLink?: string;
}

export const professionalCertifications: Certificate[] = [
  {
    id: "winops",
    title: "WinOps Certified Engineer",
    code: "WNO-101",
    organization: "Appkademiya",
    date: "Aug 2026",
    image: "/certificates/professional/winops.png",
    group: "professional",
    verifyLink: "https://drive.google.com/file/d/1vLGlw5XjrzHbgOaCbp1yQXL9WuqdkfjG/view",
  },
  {
    id: "linuxops",
    title: "LinuxOps Certified Engineer",
    code: "LXO-101",
    organization: "Appkademiya",
    date: "Aug 2026",
    image: "/certificates/professional/linuxops.png",
    tags: ["DevOps", "Systems Engineering"],
    group: "professional",
    verifyLink: "https://drive.google.com/file/d/1w4TAvXzTFZqnkTrFCIA5zYkPGpNox5He/view",
  },
  {
    id: "ccp",
    title: "Certified Cybersecurity Professional",
    code: "CCP",
    organization: "Appkademiya",
    date: "Aug 2026",
    image: "/certificates/professional/ccp.png",
    group: "professional",
    verifyLink: "https://drive.google.com/file/d/1Eu-O28YSHDoe8dRi2UQ_FGalv_C5mEXl/view",
  },
  {
    id: "csih",
    title: "TESDA Computer Security Incident Handling Level 1",
    code: "2025-13-04-ICT000000-076",
    organization: "Joysis Tech Voc Inc.",
    date: "Jul 2026",
    image: "/certificates/professional/csih.png",
    tags: ["Incident Handling", "Security Incident Response"],
    group: "professional",
    verifyLink: "https://drive.google.com/file/d/1-ZOCsoKdfVxFZ6_sVidL0MXpnkpBxTfB/view",
  },
];

export const courses: Certificate[] = [
  {
    id: "claude101",
    title: "Claude 101",
    organization: "Anthropic",
    date: "",
    image: "/certificates/courses/claude-101.png",
    group: "course",
    verifyLink: "https://drive.google.com/file/d/10_dwXuUON0NTfb8s9tVkqfokISPVd4rR/view",
  },
  {
    id: "intro-cybersecurity",
    title: "Introduction to Cybersecurity",
    organization: "",
    date: "",
    image: "/certificates/courses/intcyb.png",
    group: "course",
  },
  {
    id: "uiux-flyrank",
    title: "UI/UX Design - Certificate of Completion",
    organization: "FlyRank AI",
    date: "",
    image: "/certificates/courses/flyrank.png",
    group: "course",
  },
];

// Events will be added later
export const eventsAndSeminars: Certificate[] = [];
