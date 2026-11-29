export const metadata = {
  title: "CyberDefenders DFIR Investigation Labs | abdoskills",
  description: "Hands-on operational digital forensics and incident response investigations: real enterprise breach pcaps, memory dumps, and malware telemetry.",
  openGraph: {
    title: "CyberDefenders DFIR Investigation Labs // abdoskills",
    description: "Hands-on operational digital forensics and incident response investigations: real enterprise breach pcaps, memory dumps, and malware telemetry.",
    url: "https://www.abdoskills.me/labs/cyberdefenders",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/cyberdefenders/cyberdefenders_banner.png",
        width: 1200,
        height: 630,
        alt: "CyberDefenders DFIR Investigation Labs",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "CyberDefenders DFIR Investigation Labs // abdoskills",
    description: "Hands-on operational digital forensics and incident response investigations: real enterprise breach pcaps, memory dumps, and malware telemetry.",
    images: ["/images/cyberdefenders/cyberdefenders_banner.png"],
    creator: "@abdoskills",
  },
};

export default function CyberDefendersLayout({ children }) {
  return children;
}
