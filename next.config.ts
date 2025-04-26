import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    //domains: ["res.cloudinary.com"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
      },
    ], // agregá aquí los dominios que necesites
  },
  /* config options here */
};

export default nextConfig;
