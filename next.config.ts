import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: false,
  // The wheel of merch is a static page in public/merch/. Send the short URL to it.
  async redirects() {
    return [
      { source: "/merch", destination: "/merch/index.html", permanent: false },
    ];
  },
};

export default nextConfig;
