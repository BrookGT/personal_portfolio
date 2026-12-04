/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    distDir: process.env.NEXT_DIST_DIR || ".next",
    poweredByHeader: false,
    compress: true,
    images: {
        formats: ["image/webp"],
        deviceSizes: [640, 828, 1080, 1200, 1600],
        imageSizes: [96, 160, 256, 384],
        minimumCacheTTL: 60 * 60 * 24 * 30,
    },
    experimental: {
        optimizePackageImports: ["framer-motion"],
    },
};

module.exports = nextConfig;
