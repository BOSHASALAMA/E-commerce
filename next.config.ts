import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.imgur.com',

      },
      {
        protocol: 'https',
        hostname: 'cdn.pixabay.com',

      },
      {
        protocol:'https',
        hostname:'kitpapa.net'
      },
      {
        protocol:'https',
        hostname:'placeimg.com',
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