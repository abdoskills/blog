export const metadata = {
  title: "SunshineCTF Digital Forensics Writeups | abdoskills",
  description: "SunshineCTF digital forensics walkthroughs: audio steganography, disk imaging, memory analysis, and network packet forensics.",
  openGraph: {
    title: "SunshineCTF Digital Forensics Writeups // abdoskills",
    description: "SunshineCTF digital forensics walkthroughs: audio steganography, disk imaging, memory analysis, and network packet forensics.",
    url: "https://www.abdoskills.me/ctfs/sunshine",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/sunshine_welcome_call.jpg",
        width: 1200,
        height: 630,
        alt: "SunshineCTF Digital Forensics Writeups",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "SunshineCTF Digital Forensics Writeups // abdoskills",
    description: "SunshineCTF digital forensics walkthroughs: audio steganography, disk imaging, memory analysis, and network packet forensics.",
    images: ["/images/sunshine_welcome_call.jpg"],
    creator: "@abdoskills",
  },
};

export default function SunshineLayout({ children }) {
  return children;
}
