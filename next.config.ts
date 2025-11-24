

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "moviestore-360.s3.ap-south-1.amazonaws.com",
        port: "",
      },
    ],
  },
};

export default nextConfig;

