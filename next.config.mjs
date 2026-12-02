export default {
  cleanDistDir: process.env.KEEP_BUILD_CACHE !== "1",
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
