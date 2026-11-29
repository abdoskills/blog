export const metadata = {
  title: "Cyber Games War Games Forensics Solutions | abdoskills",
  description: "National cyber defense exercises and war games forensics challenges: enterprise triage, attack chain reconstruction, and memory analysis.",
  openGraph: {
    title: "Cyber Games War Games Forensics Solutions // abdoskills",
    description: "National cyber defense exercises and war games forensics challenges: enterprise triage, attack chain reconstruction, and memory analysis.",
    url: "https://www.abdoskills.me/ctfs/war-games",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/cgwars_hub.jpg",
        width: 1200,
        height: 630,
        alt: "Cyber Games War Games Forensics Solutions",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Cyber Games War Games Forensics Solutions // abdoskills",
    description: "National cyber defense exercises and war games forensics challenges: enterprise triage, attack chain reconstruction, and memory analysis.",
    images: ["/images/cgwars_hub.jpg"],
    creator: "@abdoskills",
  },
};

export default function WarGamesLayout({ children }) {
  return children;
}
