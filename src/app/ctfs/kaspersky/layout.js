export const metadata = {
  title: "Kaspersky Industrial CTF Forensics Walkthroughs | abdoskills",
  description: "Kaspersky Industrial CyberSecurity CTF solutions: ICS telemetry, packet analysis, firmware reversing, and industrial protocol dissection.",
  openGraph: {
    title: "Kaspersky Industrial CTF Forensics Walkthroughs // abdoskills",
    description: "Kaspersky Industrial CyberSecurity CTF solutions: ICS telemetry, packet analysis, firmware reversing, and industrial protocol dissection.",
    url: "https://www.abdoskills.me/ctfs/kaspersky",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/kaspersky_hub.jpg",
        width: 1200,
        height: 630,
        alt: "Kaspersky Industrial CTF Forensics Walkthroughs",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Kaspersky Industrial CTF Forensics Walkthroughs // abdoskills",
    description: "Kaspersky Industrial CyberSecurity CTF solutions: ICS telemetry, packet analysis, firmware reversing, and industrial protocol dissection.",
    images: ["/images/kaspersky_hub.jpg"],
    creator: "@abdoskills",
  },
};

export default function KasperskyLayout({ children }) {
  return children;
}
