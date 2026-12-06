/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.VERCEL ? ".next" : ".next-validation",
};

export default nextConfig;
