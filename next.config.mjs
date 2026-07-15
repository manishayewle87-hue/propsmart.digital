// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
  },
  // Disable Turbopack for production builds (font URL resolution bug)
  experimental: {},
};
export default nextConfig;

