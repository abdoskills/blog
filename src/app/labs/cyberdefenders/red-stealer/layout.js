export const metadata = {
  title: "RedLine Stealer Malware Analysis & C2 Triage | abdoskills",
  description: "Reverse engineering and behavioral telemetry of RedLine Stealer: browser credential harvesting, Discord/Telegram token extraction, and network C2 communication.",
  openGraph: {
    title: "RedLine Stealer Malware Analysis & C2 Triage // CyberDefenders Lab",
    description: "Reverse engineering and behavioral analysis of RedLine Stealer: credential harvesting, token extraction, and Telegram C2 telemetry.",
    url: "https://www.abdoskills.me/labs/cyberdefenders/red-stealer",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/cyberdefenders/red_stealer_banner.png",
        width: 1200,
        height: 630,
        alt: "RedLine Stealer Malware Analysis & C2 Triage",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "RedLine Stealer Malware Analysis & C2 Triage // CyberDefenders Lab",
    description: "Reverse engineering and behavioral analysis of RedLine Stealer: credential harvesting, token extraction, and Telegram C2 telemetry.",
    images: ["/images/cyberdefenders/red_stealer_banner.png"],
    creator: "@abdoskills",
  },
};

export default function RedStealerLayout({ children }) {
  return children;
}
