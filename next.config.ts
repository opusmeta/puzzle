import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // Allow cross-device access to assets
  async headers() {
    return [
      {
        source: '/_next/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
        ],
      },
    ];
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    serverActions: {
      allowedOrigins: [
        'wr1kuc-185-171-80-159.ru.tuna.am',
        '*.tuna.am',
        '*.loca.lt',
        '*.tunnelmole.net',
        '*.trycloudflare.com'
      ],
    },
  },
  // Next.js 14.1+ / 15 property for HMR
  // @ts-ignore
  allowedDevOrigins: [
    'wr1kuc-185-171-80-159.ru.tuna.am',
    '*.tuna.am',
    '*.loca.lt',
    '*.tunnelmole.net',
    '*.trycloudflare.com'
  ]
};

export default nextConfig;
