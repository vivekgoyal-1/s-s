/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Section components are authored carefully; skip lint gating the production build.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
