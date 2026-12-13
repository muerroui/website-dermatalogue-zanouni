import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.dermazanouni.ma" }],
        destination: "https://dermazanouni.ma/:path*",
        permanent: true,
      },
      {
        source: "/fr",
        destination: "/",
        permanent: true,
      },
      {
        source: "/fr/:path*",
        destination: "/:path*",
        permanent: true,
      },
      {
        source: "/.well-known/acme-challenge/:token*",
        destination:
          "https://app.certkit.io/http-challenge/free/f7c11cdf4544480e9575e0329958de98/:token*",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/fr" },
        ...["cabinet", "conseils", "contact", "rendez-vous", "specialites", "traitements"].map((section) => ({
          source: `/${section}/:path*`,
          destination: `/fr/${section}/:path*`,
        })),
      ],
    };
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
