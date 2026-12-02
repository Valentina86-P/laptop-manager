import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // allow images from the Cloudinary CDN
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "/y4hzwztg/**" },
    ],
  },
};

export default nextConfig;