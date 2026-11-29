export const metadata = {
  title: "Curriculum Vitae | AbdelRahman Mohamed Hassan (abdoskills)",
  description: "Curriculum Vitae of AbdelRahman Mohamed Hassan: Digital Forensics & Incident Response (DFIR) practitioner, Reverse Engineer, certifications, and technical competency.",
  openGraph: {
    title: "Curriculum Vitae // AbdelRahman Mohamed Hassan",
    description: "Digital Forensics & Incident Response (DFIR) practitioner and Reverse Engineer.",
    url: "https://www.abdoskills.me/cv",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/abdoskills_og_banner.jpg",
        width: 1200,
        height: 630,
        alt: "AbdelRahman Mohamed Hassan - Curriculum Vitae",
      },
    ],
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary",
    title: "Curriculum Vitae // AbdelRahman Mohamed Hassan",
    description: "Digital Forensics & Incident Response (DFIR) practitioner and Reverse Engineer.",
    images: ["/images/abdoskills_og_banner.jpg"],
    creator: "@abdoskills",
  },
};

export default function CVLayout({ children }) {
  return children;
}
