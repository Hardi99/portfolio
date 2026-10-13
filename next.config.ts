import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Les fichiers MDX ne servent qu'au contenu des pages projet (importés
// dynamiquement depuis src/content/projects/), pas au routage.
const withMDX = createMDX();

export default withMDX(nextConfig);
