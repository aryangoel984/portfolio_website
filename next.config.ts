import type { NextConfig } from "next";
import path from "path";

const sections = ["experience", "projects", "achievements", "about", "contact"];

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async redirects() {
    return sections.map((section) => ({
      source: `/${section}`,
      destination: `/#${section}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
