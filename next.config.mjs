/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    loader: "custom",
    loaderFile: "./app/lib/imageLoader.js",
  },
};

export default nextConfig;
