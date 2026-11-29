export const metadata = {
  title: "DEADFACE CTF Forensics & Threat Intelligence | abdoskills",
  description: "Solving DEADFACE CTF digital forensics challenges: ghost town investigations, pcap analysis, and threat intelligence carving.",
  openGraph: {
    title: "DEADFACE CTF Forensics & Threat Intelligence // abdoskills",
    description: "Solving DEADFACE CTF digital forensics challenges: ghost town investigations, pcap analysis, and threat intelligence carving.",
    url: "https://www.abdoskills.me/ctfs/deadface",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/deadface_ctf_banner.jpg",
        width: 1200,
        height: 630,
        alt: "DEADFACE CTF Forensics Walkthrough",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "DEADFACE CTF Forensics & Threat Intelligence // abdoskills",
    description: "Solving DEADFACE CTF digital forensics challenges: ghost town investigations, pcap analysis, and threat intelligence carving.",
    images: ["/images/deadface_ctf_banner.jpg"],
    creator: "@abdoskills",
  },
};

export default function DeadfaceLayout({ children }) {
  return children;
}
