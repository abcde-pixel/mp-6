import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  compiler: {
    styledComponents: true,
  },

  images:{
    remotePatterns:[
      {
        protocol: "https",
        hostname: "*.githubusercontent.com",
        port: "",
        pathname: "/u/**",
      }
    ]
  }
};

export default nextConfig;
