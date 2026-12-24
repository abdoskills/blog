export const metadata = {
  title: "TAILGATE — eBPF Kernel Memory Forensics | abdoskills",
  description: "Player writeup for TAILGATE, an original Expert DFIR challenge covering Volatility 3 symbol reconstruction, hidden eBPF programs, XOR packet markers, NetFlow v9 decoding, 802.1Q framing, bpffs pins, and socket-hiding tracing hooks.",
  openGraph: {
    title: "TAILGATE // My Challenges — DFIR Writeup",
    description: "Original Linux kernel eBPF memory-forensics challenge: 8 questions, full Volatility 3 walkthrough, and 18 live screenshots.",
    url: "https://www.abdoskills.me/challenges/tailgate",
    siteName: "abdoskills",
    images: [
      {
        url: "/images/challenges/tailgate/tailgate_banner.jpg",
        width: 1200,
        height: 675,
        alt: "TAILGATE eBPF Kernel Memory Forensics Banner",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "TAILGATE // My Challenges — DFIR Writeup",
    description: "Original Hard DFIR challenge: eBPF rootkit, hidden sockets, NetFlow v9, and Volatility 3 symbol rebuilding.",
    images: ["/images/challenges/tailgate/tailgate_banner.jpg"],
    creator: "@abdoskills",
  },
};

export default function TailgateLayout({ children }) {
  return children;
}
