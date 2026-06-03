import { profile } from "@/data/profile";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${profile.url}/#person`,
        name: profile.name,
        givenName: "Shoeb Adnan",
        familyName: "Md.",
        jobTitle: profile.role,
        description: profile.bio,
        url: profile.url,
        email: `mailto:${profile.email}`,
        image: `${profile.url}${profile.avatar}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
        sameAs: profile.socials
          .filter((s) => s.label !== "Email")
          .map((s) => s.href),
        knowsAbout: [
          "Flutter",
          "Dart",
          "Firebase",
          "RESTful APIs",
          "Mobile Application Development",
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "United International University",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${profile.url}/#website`,
        url: profile.url,
        name: profile.domain,
        description: `Portfolio of ${profile.name}, ${profile.role}.`,
        publisher: { "@id": `${profile.url}/#person` },
        inLanguage: "en",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
