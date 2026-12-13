/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: [
    '*.run.app',
    'ais-dev-5hu4e7yy4guqye3nd36eay-1027803452286.asia-southeast1.run.app',
    'ais-pre-5hu4e7yy4guqye3nd36eay-1027803452286.asia-southeast1.run.app',
    'localhost',
    '127.0.0.1',
  ],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
