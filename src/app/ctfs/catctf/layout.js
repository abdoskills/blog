export const metadata = {
  title: "CAT CTF 2026: HORUS Ra Incident Response | abdoskills",
  description: "End-to-end Incident Response walkthrough for CAT CTF 2026 HORUS Ra: Edge SQLite artifacts, PowerShell Event ID 400 stagers, registry chunk reassembly via dnfile, and MoDi RAT PCAP triage.",
  openGraph: {
    title: "CAT CTF 2026: HORUS Ra Incident Response // abdoskills",
    description: "End-to-end Incident Response investigation of a multi-stage credential theft and C2 deployment campaign.",
    url: "https://www.abdoskills.me/ctfs/catctf",
    siteName: "abdoskills",
    images: [
      {
        url: "https://www.abdoskills.me/images/catctf_ctf_banner.jpg",
        width: 1200,
        height: 630,
        alt: "CAT CTF 2026 Incident Response Dossier",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "CAT CTF 2026: HORUS Ra Incident Response // abdoskills",
    description: "End-to-end Incident Response investigation of HORUS Ra multi-stage malware.",
    images: ["https://www.abdoskills.me/images/catctf_ctf_banner.jpg"],
    creator: "@abdoskills",
  },
};

export default function CatCtfLayout({ children }) {
  return children;
}
