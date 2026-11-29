export const metadata = {
  title: "About Me | AbdelRahman Mohamed Hassan (abdoskills)",
  description: "Digital Forensics & Incident Response (DFIR) practitioner and Reverse Engineer. Specializing in memory forensics, low-level artifact carving, covert network dissection, and Python solver engineering.",
  openGraph: {
    title: "About Me // AbdelRahman Mohamed Hassan",
    description: "DFIR practitioner & Reverse Engineer. Dual-path forensics: low-level manual analysis and automated Python solvers.",
    url: "https://www.abdoskills.me/about",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/abdoskills_og_banner.jpg",
        width: 1200,
        height: 630,
        alt: "AbdelRahman Mohamed Hassan - DFIR Practitioner & Reverse Engineer",
      },
    ],
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary",
    title: "About Me // AbdelRahman Mohamed Hassan",
    description: "DFIR practitioner & Reverse Engineer. Dual-path forensics: low-level manual analysis and automated Python solvers.",
    images: ["/images/abdoskills_og_banner.jpg"],
    creator: "@abdoskills",
  },
};

export default function AboutLayout({ children }) {
  return children;
}
