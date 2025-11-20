import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol:'https',
        hostname:'kitpapa.net'
      },
      {
        protocol:'https',
        hostname:'media.istockphoto.com',
      },
      {
        protocol:'https',
        hostname:'picsum.photos'
      },
      {
        protocol:'https',
        hostname:'m.media-amazon.com'
      }


    ],

  },
};

export default nextConfig;