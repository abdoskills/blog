export const metadata = {
  title: "WireDive Network Traffic PCAP Forensics | abdoskills",
  description: "Packet-level intrusion analysis: rogue DHCP, ARP poisoning, TLS session extraction, and suspicious workstation traffic in Wireshark.",
  openGraph: {
    title: "WireDive Network Traffic PCAP Forensics // CyberDefenders Lab",
    description: "Packet-level intrusion analysis: rogue DHCP, ARP poisoning, TLS session extraction, and suspicious workstation traffic in Wireshark.",
    url: "https://www.abdoskills.me/labs/cyberdefenders/wiredive",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/cyberdefenders/wiredive_banner.png",
        width: 1200,
        height: 630,
        alt: "WireDive Network Traffic PCAP Forensics",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "WireDive Network Traffic PCAP Forensics // CyberDefenders Lab",
    description: "Packet-level intrusion analysis: rogue DHCP, ARP poisoning, TLS session extraction, and suspicious workstation traffic in Wireshark.",
    images: ["/images/cyberdefenders/wiredive_banner.png"],
    creator: "@abdoskills",
  },
};

export default function WireDiveLayout({ children }) {
  return children;
}
