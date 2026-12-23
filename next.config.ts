import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return [{ source: "/quality", destination: "/quality-assurance", permanent: true }];
  },
};

export default config;
