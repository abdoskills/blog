export const metadata = {
  title: "SpookyCTF Forensics & Audio Stego Walkthrough | abdoskills",
  description: "Solving SpookyCTF digital forensics challenges: spectrogram analysis, memory reconstruction, and artifact carving.",
  openGraph: {
    title: "SpookyCTF Forensics & Audio Stego Walkthrough // abdoskills",
    description: "Solving SpookyCTF digital forensics challenges: spectrogram analysis, memory reconstruction, and artifact carving.",
    url: "https://www.abdoskills.me/ctfs/spooky",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/spooky_ctf_banner.jpg",
        width: 1200,
        height: 630,
        alt: "SpookyCTF Forensics Walkthrough",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "SpookyCTF Forensics & Audio Stego Walkthrough // abdoskills",
    description: "Solving SpookyCTF digital forensics challenges: spectrogram analysis, memory reconstruction, and artifact carving.",
    images: ["/images/spooky_ctf_banner.jpg"],
    creator: "@abdoskills",
  },
};

export default function SpookyLayout({ children }) {
  return children;
}
