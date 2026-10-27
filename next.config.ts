import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  reactStrictMode: true,
};

// MDX files are imported by the project pages rather than routed, so pageExtensions stays default.
const withMDX = createMDX();

export default withMDX(nextConfig);
