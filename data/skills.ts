export type SkillGroup = {
  group: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    group: "Mobile",
    items: ["Flutter", "Dart", "Android"],
  },
  {
    group: "State Management",
    items: ["Provider", "Riverpod"],
  },
  {
    group: "Local Database",
    items: ["Shared Preferences", "Hive", "Isar"],
  },
  {
    group: "Backend Integration",
    items: [
      "Firebase Firestore",
      "Realtime Database",
      "Firebase Auth",
      "Cloud Messaging (FCM)",
      "Cloud Storage",
      "RESTful APIs",
      "Dio",
      "HTTP Client",
      "Supabase",
    ],
  },
  {
    group: "UI / UX",
    items: [
      "Material Design (M3)",
      "Custom Widgets",
      "Adaptive Design",
      "Hero animations",
      "AnimatedBuilder",
      "Lottie",
      "Rive",
      "Custom Painter",
    ],
  },
  {
    group: "Tools & Version Control",
    items: ["VS Code", "Android Studio", "Xcode", "Git", "GitHub", "GOGS"],
  },
];
