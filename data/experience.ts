export type Experience = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  logo: string;
  highlights?: string[];
};

export const experience: Experience[] = [
  {
    company: "Algorithm Generation",
    role: "Flutter Developer",
    location: "Dhaka, Bangladesh",
    start: "January 2023",
    end: "Present",
    logo: "/companies/ag-logo-new.jpg",
    highlights: [
      "Research and propose new mobile products, applications, and protocols.",
      "Explore feasible architectures for implementing new features.",
    ],
  },
  {
    company: "Techsist Limited",
    role: "Flutter Developer",
    location: "Dhaka, Bangladesh",
    start: "June 2022",
    end: "December 2022",
    logo: "/companies/techsist-logo.png",
    highlights: [
      "Produced fully functional mobile applications for clients and in-house products.",
      "Worked closely with UI/UX designers, backend developers, and other specialists.",
    ],
  },
  {
    company: "Antopolis",
    role: "Flutter Developer Intern",
    location: "Remote",
    start: "June 2020",
    end: "August 2020",
    logo: "/companies/antopolis.png",
    highlights: [
      "Worked individually and in teams to develop new mobile applications.",
      "Followed best practices in development, testing, and change management.",
      "Cooperated with the team to deliver well-architected solutions.",
    ],
  },
  {
    company: "Shabash Fakibaj",
    role: "App Developer",
    location: "Remote",
    start: "February 2020",
    end: "June 2020",
    logo: "/companies/shabash-fakibaj.jpg",
    highlights: [
      "Developed the company's Android application from scratch.",
      "Supported the entire app lifecycle — concept, design, test, release, support.",
    ],
  },
];
