export const metadata = {
  title: "ASCWG Forensics & Threat Hunting Walkthroughs | abdoskills",
  description: "Arab Security Cyber Wargames (ASCWG) digital forensics investigations: disk artifacts, memory triage, packet analysis, and malware recovery.",
  openGraph: {
    title: "ASCWG Forensics & Threat Hunting Walkthroughs // abdoskills",
    description: "Arab Security Cyber Wargames (ASCWG) digital forensics investigations: disk artifacts, memory triage, packet analysis, and malware recovery.",
    url: "https://www.abdoskills.me/ctfs/ascwg",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/ascwg_hub.jpg",
        width: 1200,
        height: 630,
        alt: "ASCWG Forensics Walkthroughs",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "ASCWG Forensics & Threat Hunting Walkthroughs // abdoskills",
    description: "Arab Security Cyber Wargames (ASCWG) digital forensics investigations: disk artifacts, memory triage, packet analysis, and malware recovery.",
    images: ["/images/ascwg_hub.jpg"],
    creator: "@abdoskills",
  },
};

export default function ASCWGLayout({ children }) {
  return children;
}
