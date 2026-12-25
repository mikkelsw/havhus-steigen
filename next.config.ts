import type { NextConfig } from "next";

// GitHub Pages serves project sites under /<repo-name>.
const repoBase = "/havhus-steigen";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: repoBase,
  assetPrefix: repoBase,
};

export default nextConfig;
