export const metadata = {
  title: "DFIR Specialization Roadmap & Forensic Foundations | abdoskills",
  description: "Explore the hands-on DFIR specialization roadmap: evidence integrity hashing, physical disk imaging with FTK Imager, memory triage, network packet analysis, and enterprise threat hunting.",
  openGraph: {
    title: "DFIR Specialization Roadmap // Forensic Foundations",
    description: "Hands-on digital forensics learning paths: evidence integrity, FTK Imager disk acquisition, and operational filesystem reconnaissance.",
    url: "https://www.abdoskills.me/learn",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/dfir_roadmap_banner.png",
        width: 1200,
        height: 630,
        alt: "DFIR Specialization Roadmap & Forensic Foundations",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "DFIR Specialization Roadmap // Forensic Foundations",
    description: "Hands-on digital forensics learning paths: evidence integrity, FTK Imager disk acquisition, and operational filesystem reconnaissance.",
    images: ["/images/dfir_roadmap_banner.png"],
    creator: "@abdoskills",
  },
};

export default function LearnLayout({ children }) {
  return children;
}
