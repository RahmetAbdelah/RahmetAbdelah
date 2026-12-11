export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  repository: string;
  status?: string;
};

export const projects: Project[] = [
  {
    slug: "teregna",
    number: "01",
    title: "Teregna",
    category: "Smart Queue / Appointment Management",
    description:
      "A hybrid smart queue management and appointment scheduling platform with web, mobile, and backend components.",
    stack: ["React", "Flutter", "Spring Boot"],
    repository: "https://github.com/RahmetAbdelah/TEREGNA-smartqueue-management-",
  },
  {
    slug: "touch-by-mina",
    number: "02",
    title: "Touch by Mina",
    category: "Beauty / Reservation System",
    description:
      "An independently developed booking and reservation website for a makeup artist.",
    stack: ["Next.js", "PostgreSQL"],
    repository: "https://github.com/RahmetAbdelah/Touch_by_mina",
  },
  {
    slug: "tourme",
    number: "03",
    title: "TourMe",
    category: "Tourism / Travel Technology",
    description:
      "A full-stack Ethiopian tourism platform focused on destination discovery and travel experiences.",
    stack: ["Next.js", "PostgreSQL"],
    repository: "https://github.com/RahmetAbdelah/Tour-me",
  },
  {
    slug: "restaurant-platform",
    number: "04",
    title: "Restaurant Management Platform",
    category: "Restaurant Technology",
    description:
      "A full-stack restaurant platform supporting restaurant-related digital operations.",
    stack: ["Next.js", "Go", "PostgreSQL"],
    repository: "https://github.com/RahmetAbdelah/Nextjs_capstone-project",
    status: "Currently in Development",
  },
  {
    slug: "agency-corporate-website",
    number: "05",
    title: "Agency Corporate Website",
    category: "Corporate / Business Website",
    description:
      "A corporate website establishing an agency's digital presence and presenting its services.",
    stack: ["React"],
    repository: "https://github.com/RahmetAbdelah/Abi_miftah_agency",
  },
  {
    slug: "smart-pharma",
    number: "06",
    title: "Smart Pharma",
    category: "Pharmaceutical E-commerce",
    description:
      "A pharmaceutical e-commerce platform for product discovery and an online shopping interface.",
    stack: ["React", "PHP"],
    repository: "https://github.com/RahmetAbdelah/smartpharma1",
  },
];

