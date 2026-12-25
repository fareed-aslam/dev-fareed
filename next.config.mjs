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
  async redirects() {
    return [
      {
        source: '/scholar',
        destination: 'https://scholar.google.com/citations?user=OUjjNxkAAAAJ',
        permanent: true,
      },
      {
        source: '/orcid',
        destination: 'https://orcid.org/0009-0008-1678-0634',
        permanent: true,
      },
      {
        source: '/rg',
        destination: 'https://www.researchgate.net/profile/Muhammad-Fareed-36',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
