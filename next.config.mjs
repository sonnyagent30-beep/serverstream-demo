/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static: this demo has no server, no live feed and no auth.
  output: "export",
  // GitHub Pages serves the site from /serverstream-demo/
  basePath: "/serverstream-demo",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
