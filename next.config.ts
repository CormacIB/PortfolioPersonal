import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: every page is rendered to HTML at build time and no
  // server logic can creep in. The build fails if anything requires a server.
  output: "export",
};

export default nextConfig;
