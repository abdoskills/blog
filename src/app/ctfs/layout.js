export const metadata = {
  title: "CTF Forensics Walkthroughs & Writeups | abdoskills",
  description: "Curated collection of competitive digital forensics capture-the-flag walkthroughs: NahamCon, SpookyCTF, DEADFACE, ByteMe, SunshineCTF, and PicoCTF.",
  openGraph: {
    title: "CTF Forensics Walkthroughs & Writeups // abdoskills",
    description: "Curated collection of competitive digital forensics capture-the-flag walkthroughs and solutions.",
    url: "https://www.abdoskills.me/ctfs",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/ctfs_hub.jpg",
        width: 1200,
        height: 630,
        alt: "CTF Forensics Walkthroughs & Writeups",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "CTF Forensics Walkthroughs & Writeups // abdoskills",
    description: "Curated collection of competitive digital forensics capture-the-flag walkthroughs and solutions.",
    images: ["/images/ctfs_hub.jpg"],
    creator: "@abdoskills",
  },
};

export default function CTFsLayout({ children }) {
  return children;
}
