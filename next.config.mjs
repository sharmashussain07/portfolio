const isGithubPages = process.env.GITHUB_PAGES === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: isGithubPages ? "/portfolio" : "",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  devIndicators: false,
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubPages ? "/portfolio" : "",
  },
};

export default nextConfig;
