export const metadata = {
  title: "SunshineCTF 2026: Digital Forensics Walkthroughs | abdoskills",
  description: "Screenshot-verified Digital Forensics walkthroughs for SunshineCTF 2026: Welcome Call! VoIP RTP backmasking, u cut me off PNG IHDR height repair, and NAS coal PPTM macro analysis.",
  openGraph: {
    title: "SunshineCTF 2026: Digital Forensics Walkthroughs // abdoskills",
    description: "VoIP telephony RTP audio carving, PNG IHDR height repair, and malicious PPTM macro deobfuscation.",
    url: "https://www.abdoskills.me/ctfs/sunshine",
    siteName: "abdoskills",
    images: [
      {
        url: "https://www.abdoskills.me/images/sunshine_ctf_banner.jpg",
        width: 1200,
        height: 630,
        alt: "SunshineCTF 2026 Digital Forensics Dossier",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "SunshineCTF 2026: Digital Forensics Walkthroughs // abdoskills",
    description: "VoIP telephony RTP audio carving, PNG IHDR height repair, and malicious PPTM macro deobfuscation.",
    images: ["https://www.abdoskills.me/images/sunshine_ctf_banner.jpg"],
    creator: "@abdoskills",
  },
};

export default function SunshineLayout({ children }) {
  return children;
}
