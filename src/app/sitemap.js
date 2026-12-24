export default function sitemap() {
  const baseUrl = "https://www.abdoskills.me";

  const staticRoutes = [
    "",
    "/challenges",
    "/challenges/tailgate",
    "/ctfs",
    "/ctfs/nahamcon",
    "/ctfs/spooky",
    "/ctfs/deadface",
    "/ctfs/byte-me",
    "/ctfs/byte-me/forensics",
    "/ctfs/byte-me/missions",
    "/ctfs/sunshine",
    "/ctfs/catctf",
    "/ctfs/picoctf",
    "/labs",
    "/labs/cyberdefenders",
    "/labs/cyberdefenders/blackenergy",
    "/labs/cyberdefenders/3cx-supply-chain",
    "/labs/cyberdefenders/red-stealer",
    "/labs/cyberdefenders/openwire",
    "/labs/cyberdefenders/wiredive",
    "/labs/cyberdefenders/ulysses",
    "/learn",
    "/about",
    "/cv",
    "/posts/catctf-horus-ra",
    "/posts/sunshine-welcome-call",
    "/posts/sunshine-u-cut-me-off",
    "/posts/sunshine-nas-coal",
    "/posts/picoctf-rogue-tower",
    "/posts/picoctf-webnet0",
    "/posts/picoctf-b1g-mac",
    "/posts/picoctf-c0rrupt",
    "/posts/picoctf-like1000",
    "/posts/picoctf-m00nwalk2",
    "/posts/picoctf-shark-on-wire-2",
    "/posts/picoctf-what-lies-within",
  ];

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route.startsWith("/posts/") ? 0.8 : 0.9,
  }));
}
