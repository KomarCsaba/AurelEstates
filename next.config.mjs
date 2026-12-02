export default {
  cleanDistDir: false,
  experimental: { cpus: 2 },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/", destination: "/hu", permanent: false },
      ...[
        "properties",
        "services",
        "sell",
        "about",
        "agents",
        "journal",
        "favorites",
        "contact",
      ].map((section) => ({
        source: "/" + section + "/:path*",
        destination: "/hu/" + section + "/:path*",
        permanent: false,
      })),
    ];
  },
};
