export type ProjectLink = {
  label: string;
  href: string;
  kind: "primary" | "source" | "video" | "drive" | "post";
};

export type Project = {
  id: string;
  name: string;
  blurb: string;
  description?: string;
  image?: string;
  tech: string[];
  links: ProjectLink[];
};

// Sourced from Firestore `works` collection
// (project: my-portfolio-data-387463278, public-readable).
export const projects: Project[] = [
  {
    id: "plan-my-trip",
    name: "Plan My Trip",
    blurb: "Flutter web travel planner powered by Gemini AI.",
    description: "Exploring Gemini AI with a Flutter web based project.",
    image: "https://raw.githubusercontent.com/Adnanbd/img/main/appScreenshot/planmytrip.jpg",
    tech: ["Flutter Web", "Dart", "Gemini AI", "Firebase Hosting"],
    links: [
      { label: "Live", href: "https://plan-my-trip-305b7.web.app/", kind: "primary" },
      { label: "GitHub", href: "https://github.com/Adnanbd/Travel-Planner-using-GEMINI-AI", kind: "source" },
    ],
  },
  {
    id: "artboard",
    name: "ArtBoard",
    blurb: "A fun Flutter art app — draw, sketch, play.",
    description: "Custom Painter, gesture handling, and a tiny color palette.",
    image: "https://raw.githubusercontent.com/Adnanbd/img/main/appScreenshot/artboard_ss.jpg",
    tech: ["Flutter", "Dart", "Custom Painter"],
    links: [
      { label: "GitHub", href: "https://github.com/Adnanbd/Art-Board-Flutter", kind: "source" },
      {
        label: "LinkedIn post",
        href: "https://www.linkedin.com/posts/md-shoeb-adnan_flutter-activity-7027299403908423681-YK_n?utm_source=share&utm_medium=member_desktop",
        kind: "post",
      },
    ],
  },
  {
    id: "covid-tracker",
    name: "Covid Tracker App",
    blurb: "Get alerted with COVID-19 latest data.",
    description: "Dashboard for live country and global stats over a public COVID API.",
    image: "https://raw.githubusercontent.com/Adnanbd/img/main/appScreenshot/covid.jpg",
    tech: ["Flutter", "Dart", "REST API"],
    links: [
      { label: "Download APK", href: "https://rb.gy/mnbekp", kind: "drive" },
      { label: "Demo video", href: "https://youtu.be/nLVuyX3Ec4o?si=cBkm1vmEH18nKKMn", kind: "video" },
    ],
  },
  {
    id: "xkcd-comic",
    name: "XKCD Comic App",
    blurb: "Tiny comic reader for xkcd.",
    description: "Random comic, latest comic, and a clean reader UI in Flutter.",
    image: "https://raw.githubusercontent.com/Adnanbd/img/main/appScreenshot/xkcd_comic_app.jpg",
    tech: ["Flutter", "Dart", "REST API"],
    links: [
      { label: "GitHub", href: "https://github.com/Adnanbd/xkcd-comic-app-flutter", kind: "source" },
    ],
  },
  {
    id: "shabash-fakibaj",
    name: "Shabash Fakibaj",
    blurb: "Simple company profile app — my first shipped Android project.",
    description: "Built from scratch while at Shabash Fakibaj. Basic UI, full app lifecycle.",
    image: "https://raw.githubusercontent.com/Adnanbd/img/main/appScreenshot/shabash.jpg",
    tech: ["Android", "Java"],
    links: [
      { label: "Download APK", href: "https://drive.google.com/uc?export=download&id=13jv60uO2n0g1F2KYCDRMCe0InbOPRBxM", kind: "drive" },
      { label: "Demo video", href: "https://youtu.be/-3PLWGsNGKE?si=Gc4IgDCiyJgVP5-0", kind: "video" },
    ],
  },
];
