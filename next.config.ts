import type {NextConfig} from "next";

// Static site: `next build` writes plain files to ./build, the same folder
// Netlify and the GitHub workflow already publish.
const config: NextConfig = {
  output: "export",
  distDir: "build",
  images: {unoptimized: true}
};

export default config;
