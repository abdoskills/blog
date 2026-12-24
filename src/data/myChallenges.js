export const myChallenges = [
  {
    title: "TAILGATE",
    slug: "tailgate",
    href: "/challenges/tailgate",
    badge: "ORIGINAL CHALLENGE",
    category: "DFIR / Linux Kernel Memory Forensics",
    difficulty: "Hard",
    points: "8 QUESTIONS",
    tagline: "eBPF Rootkit, Hidden Sockets & NetFlow v9",
    description:
      "Customs manifests from Meridian Freight's Rotterdam branch keep leaking through gateway gw-edge-01. Rebuild Volatility 3 symbols from the live 6.8.12-edge RAM dump, hunt hidden eBPF programs and maps, reverse an XOR packet marker, decode NetFlow v9 with 802.1Q framing, and expose the socket-hiding tracing hook.",
    image: "/images/challenges/tailgate/tailgate_banner.jpg",
    tags: ["eBPF", "Volatility 3", "Linux Kernel", "NetFlow v9", "802.1Q", "BPFFS"],
    artifact: "TAILGATE_player.zip",
    time: "Author Writeup · 18 Screenshots",
  },
];
