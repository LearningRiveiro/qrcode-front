import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    //domains: ["res.cloudinary.com"],

    //domains: ["res.cloudinary.com", "placehold.co"], // agrega aquí los dominios que necesitas

    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
        port: "",
      },
    ], // agregá aquí los dominios que necesites
  },
  /* config options here */
};

export default nextConfig;
