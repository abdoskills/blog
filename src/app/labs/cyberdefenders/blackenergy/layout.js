export const metadata = {
  title: "BlackEnergy Rootkit Memory Forensics | abdoskills",
  description: "Advanced memory forensics using Volatility 3: detecting kernel rootkits, hidden drivers, SSDT hooks, and injected stealth processes in Windows memory dumps.",
  openGraph: {
    title: "BlackEnergy Rootkit Memory Forensics // CyberDefenders Lab",
    description: "Advanced memory triage using Volatility 3: detecting kernel rootkits, hidden drivers, SSDT hooks, and injected stealth processes.",
    url: "https://www.abdoskills.me/labs/cyberdefenders/blackenergy",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/cyberdefenders/blackenergy_banner.png",
        width: 1200,
        height: 630,
        alt: "BlackEnergy Rootkit Memory Forensics",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "BlackEnergy Rootkit Memory Forensics // CyberDefenders Lab",
    description: "Advanced memory triage using Volatility 3: detecting kernel rootkits, hidden drivers, SSDT hooks, and injected stealth processes.",
    images: ["/images/cyberdefenders/blackenergy_banner.png"],
    creator: "@abdoskills",
  },
};

export default function BlackEnergyLayout({ children }) {
  return children;
}
