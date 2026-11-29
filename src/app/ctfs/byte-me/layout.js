export const metadata = {
  title: "ByteMe CTF 2026 Forensics Walkthrough | abdoskills",
  description: "Complete DFIR walkthrough of ByteMe CTF forensics challenges: audio steganography, memory dump extraction, and corrupted filesystems.",
  openGraph: {
    title: "ByteMe CTF 2026 Forensics Walkthrough // abdoskills",
    description: "Complete DFIR walkthrough of ByteMe CTF forensics challenges: audio steganography, memory dump extraction, and corrupted filesystems.",
    url: "https://www.abdoskills.me/ctfs/byte-me",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/byteme_ctf_banner.jpg",
        width: 1200,
        height: 630,
        alt: "ByteMe CTF 2026 Forensics Walkthrough",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "ByteMe CTF 2026 Forensics Walkthrough // abdoskills",
    description: "Complete DFIR walkthrough of ByteMe CTF forensics challenges: audio steganography, memory dump extraction, and corrupted filesystems.",
    images: ["/images/byteme_ctf_banner.jpg"],
    creator: "@abdoskills",
  },
};

export default function ByteMeLayout({ children }) {
  return children;
}
