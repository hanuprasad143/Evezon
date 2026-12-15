/**@type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  reactStrictMode: true,
  trailingSlash: true,
  swcMinify: true,
  // Serve the app (and its CSS/JS/images) from this site's own root.
  // The template originally pointed these at the vendor's demo server
  // ("/ynex-js/preview" on nextjs.spruko.com), which broke all styling when deployed.
  basePath: "",
  images: {
    loader: "imgix",
    path: "/",
  },
};

module.exports = nextConfig;
