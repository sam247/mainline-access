/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: false },
  transpilePackages: ["engine"],
  async redirects() {
    return [
      {
        source: "/cost",
        destination: "/companies-cost",
        permanent: true,
      },
      // Five-pillar retirements — single-hop 301s (wildcard, not per-location mass list)
      {
        source: "/commercial-cctv-installation",
        destination: "/commercial-cctv",
        permanent: true,
      },
      {
        source: "/commercial-cctv-installation/:location*",
        destination: "/commercial-cctv/:location*",
        permanent: true,
      },
      {
        source: "/services/commercial-cctv-installation",
        destination: "/services/commercial-cctv",
        permanent: true,
      },
      {
        source: "/ip-camera-systems",
        destination: "/commercial-cctv",
        permanent: true,
      },
      {
        source: "/ip-camera-systems/:location*",
        destination: "/commercial-cctv/:location*",
        permanent: true,
      },
      {
        source: "/services/ip-camera-systems",
        destination: "/services/commercial-cctv",
        permanent: true,
      },
      {
        source: "/perimeter-security-systems",
        destination: "/perimeter-security",
        permanent: true,
      },
      {
        source: "/perimeter-security-systems/:location*",
        destination: "/perimeter-security/:location*",
        permanent: true,
      },
      {
        source: "/services/perimeter-security-systems",
        destination: "/services/perimeter-security",
        permanent: true,
      },
      {
        source: "/security-system-integration",
        destination: "/security-upgrades",
        permanent: true,
      },
      {
        source: "/security-system-integration/:location*",
        destination: "/security-upgrades",
        permanent: true,
      },
      {
        source: "/services/security-system-integration",
        destination: "/security-upgrades",
        permanent: true,
      },
      {
        source: "/cctv-installation",
        destination: "/commercial-cctv",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
