export type Social = {
  label: string;
  href: string;
  handle: string;
};

export const profile = {
  name: "Md. Shoeb Adnan",
  role: "Flutter Developer",
  tagline: "Flutter Developer · Backend Integration",
  bio: "I'm a Flutter developer with over 4 years of experience, based in Bangladesh 🇧🇩. I love to code 💻, love a peaceful night with family, and enjoy the sea beach 🌊 and good food 🍽️.",
  about:
    "Computer Science graduate (B.Sc., UIU — CGPA 3.94/4.00, Summa Cum Laude) with a strong foundation in software development, programming, and problem-solving. I enjoy designing and shipping efficient, user-friendly applications. Started as a Flutter intern at Antopolis in 2020, moved on to Techsist Limited, and have been a Flutter Developer at Algorithm Generation in Dhaka since January 2023 — researching mobile products, exploring architectures, and shipping features end-to-end.",
  email: "shoeb.adnan.cse@gmail.com",
  phone: "+880 1748 214521",
  location: "Dhaka, Bangladesh",
  domain: "shoebadnan.vercel.app",
  url: "https://shoebadnan.vercel.app",
  avatar: "/img-mine.jpg",
  resume: "/Shoeb_Adnan.pdf",
  socials: [
    { label: "GitHub",   href: "https://github.com/Adnanbd",                       handle: "@Adnanbd" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/md-shoeb-adnan/",      handle: "md-shoeb-adnan" },
    { label: "YouTube",  href: "https://www.youtube.com/@md.shoebadnan2579",       handle: "@md.shoebadnan2579" },
    { label: "Facebook", href: "https://www.facebook.com/adnan.shoeb.khan",        handle: "adnan.shoeb.khan" },
    { label: "Email",    href: "mailto:shoeb.adnan.cse@gmail.com",                 handle: "shoeb.adnan.cse@gmail.com" },
  ] satisfies Social[],
} as const;
