/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@repo/ui', '@repo/utils'],
  reactStrictMode: true,
  eslint: {
    dirs: ['src'],
  },
};

module.exports = nextConfig;
