export const metadata = {
  title: "Cyber Defense & DFIR Investigation Labs | abdoskills",
  description: "Hands-on cyber defense labs, enterprise threat hunting environments, and digital forensics case studies across CyberDefenders and custom scenarios.",
  openGraph: {
    title: "Cyber Defense & DFIR Investigation Labs // abdoskills",
    description: "Hands-on cyber defense labs, enterprise threat hunting environments, and digital forensics case studies across CyberDefenders and custom scenarios.",
    url: "https://www.abdoskills.me/labs",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/cyber_defense_labs.jpg",
        width: 1200,
        height: 630,
        alt: "Cyber Defense & DFIR Investigation Labs",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Cyber Defense & DFIR Investigation Labs // abdoskills",
    description: "Hands-on cyber defense labs, enterprise threat hunting environments, and digital forensics case studies across CyberDefenders and custom scenarios.",
    images: ["/images/cyber_defense_labs.jpg"],
    creator: "@abdoskills",
  },
};

export default function LabsLayout({ children }) {
  return children;
}
