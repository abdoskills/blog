export const metadata = {
  title: "PicoCTF Forensics Archive: 8 Screenshot-Verified Walkthroughs | abdoskills",
  description: "Screenshot-verified PicoCTF forensics writeups: Rogue Tower IMSI catcher, m00nwalk2 SSTV/steghide, WebNet0 TLS RSA decryption, B1g_Mac WinDbg EIP hijack, c0rrupt PNG hex repair, like1000, Shark on Wire 2, and What Lies Within.",
  openGraph: {
    title: "PicoCTF Forensics & Binary Archive // abdoskills",
    description: "8 screenshot-verified PicoCTF digital forensics walkthroughs with Wireshark, Ghidra, WinDbg, zsteg, and Python automation.",
    url: "https://www.abdoskills.me/ctfs/picoctf",
    siteName: "abdoskills",
    images: [
      {
        url: "https://www.abdoskills.me/images/picoctf_ctf_banner.jpg",
        width: 1200,
        height: 630,
        alt: "PicoCTF Forensics & Binary Archive",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "PicoCTF Forensics & Binary Archive // abdoskills",
    description: "8 screenshot-verified PicoCTF digital forensics walkthroughs.",
    images: ["https://www.abdoskills.me/images/picoctf_ctf_banner.jpg"],
    creator: "@abdoskills",
  },
};

export default function PicoCtfLayout({ children }) {
  return children;
}
