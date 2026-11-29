export const metadata = {
  title: "ActiveMQ OpenWire CVE-2023-46604 Exploitation Analysis | abdoskills",
  description: "Deep-dive network PCAP and host forensics analyzing the ActiveMQ OpenWire RCE vulnerability, malicious ClassPathXmlApplicationContext loading, and C2 triage.",
  openGraph: {
    title: "ActiveMQ OpenWire CVE-2023-46604 Exploitation Analysis // CyberDefenders Lab",
    description: "Deep-dive network PCAP and host forensics analyzing the ActiveMQ OpenWire RCE vulnerability, payload extraction, and C2 triage.",
    url: "https://www.abdoskills.me/labs/cyberdefenders/openwire",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/cyberdefenders/openwire_banner.png",
        width: 1200,
        height: 630,
        alt: "ActiveMQ OpenWire CVE-2023-46604 Exploitation Analysis",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "ActiveMQ OpenWire CVE-2023-46604 Exploitation Analysis // CyberDefenders Lab",
    description: "Deep-dive network PCAP and host forensics analyzing the ActiveMQ OpenWire RCE vulnerability, payload extraction, and C2 triage.",
    images: ["/images/cyberdefenders/openwire_banner.png"],
    creator: "@abdoskills",
  },
};

export default function OpenWireLayout({ children }) {
  return children;
}
