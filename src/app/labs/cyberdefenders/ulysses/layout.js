export const metadata = {
  title: "Ulysses Cobalt Strike C2 & DNS Tunneling | abdoskills",
  description: "Enterprise threat hunting and PCAP packet reconstruction: unmasking Cobalt Strike malleable C2 profiles, DNS covert channels, and lateral movement.",
  openGraph: {
    title: "Ulysses Cobalt Strike C2 & DNS Tunneling // CyberDefenders Lab",
    description: "Enterprise threat hunting and PCAP packet reconstruction: unmasking Cobalt Strike malleable C2 profiles and DNS covert channels.",
    url: "https://www.abdoskills.me/labs/cyberdefenders/ulysses",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/cyberdefenders/ulysses_banner.png",
        width: 1200,
        height: 630,
        alt: "Ulysses Cobalt Strike C2 & DNS Tunneling",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Ulysses Cobalt Strike C2 & DNS Tunneling // CyberDefenders Lab",
    description: "Enterprise threat hunting and PCAP packet reconstruction: unmasking Cobalt Strike malleable C2 profiles and DNS covert channels.",
    images: ["/images/cyberdefenders/ulysses_banner.png"],
    creator: "@abdoskills",
  },
};

export default function UlyssesLayout({ children }) {
  return children;
}
