export const metadata = {
  title: "3CX Supply Chain Attack Investigation | abdoskills",
  description: "Forensic investigation of the 3CXDesktopApp supply chain compromise: DLL side-loading (ffmpeg.dll, d3dcompiler_47.dll), encrypted RC4 payload decryption, and evasion telemetry.",
  openGraph: {
    title: "3CX Supply Chain Attack Investigation // CyberDefenders Lab",
    description: "Forensic analysis of the 3CXDesktopApp compromise: DLL side-loading, payload extraction, and C2 beacons.",
    url: "https://www.abdoskills.me/labs/cyberdefenders/3cx-supply-chain",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/cyberdefenders/3cx_supply_chain_banner.png",
        width: 1200,
        height: 630,
        alt: "3CX Supply Chain Infection Analysis",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "3CX Supply Chain Attack Investigation // CyberDefenders Lab",
    description: "Forensic analysis of the 3CXDesktopApp compromise: DLL side-loading, payload extraction, and C2 beacons.",
    images: ["/images/cyberdefenders/3cx_supply_chain_banner.png"],
    creator: "@abdoskills",
  },
};

export default function ThreeCXLayout({ children }) {
  return children;
}
