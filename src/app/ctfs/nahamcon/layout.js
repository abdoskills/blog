export const metadata = {
  title: "NahamCon CTF Forensics Walkthroughs & Solutions | abdoskills",
  description: "Exhaustive DFIR walkthroughs for NahamCon CTF: AETHERTRACE AI agent telemetry, Glass Harmonic audio stego, Dead Air MP4 freelist carving, and NEETRhythm game reversing & RDP bitmap cache forensics.",
  openGraph: {
    title: "NahamCon CTF Forensics Walkthroughs // abdoskills",
    description: "Exhaustive DFIR walkthroughs for NahamCon CTF: AI agent telemetry, audio stego, MP4 freelist carving, and NEETRhythm game reversing & RDP bitmap cache forensics.",
    url: "https://www.abdoskills.me/ctfs/nahamcon",
    siteName: "abdoskills",
    images: [
      {
        url: "https://www.abdoskills.me/images/nahamcon_ctf_banner.jpg",
        width: 1200,
        height: 630,
        alt: "NahamCon CTF Forensics Walkthroughs",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "NahamCon CTF Forensics Walkthroughs // abdoskills",
    description: "Exhaustive DFIR walkthroughs for NahamCon CTF: AI agent telemetry, audio stego, MP4 freelist carving, and NEETRhythm game reversing & RDP bitmap cache forensics.",
    images: ["https://www.abdoskills.me/images/nahamcon_ctf_banner.jpg"],
    creator: "@abdoskills",
  },
};

export default function NahamConLayout({ children }) {
  return children;
}
