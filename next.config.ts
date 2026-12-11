import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function nextConfig(phase: string): NextConfig {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    ...(isDev ? {} : { output: 'standalone' as const }),
    distDir: isDev ? '.next-dev' : '.next',
    agentRules: false,
    experimental: {
      agentUpgrade: false,
      optimizePackageImports: [
        'lucide-react',
        'motion',
        '@vis.gl/react-google-maps',
      ],
    },
    allowedDevOrigins: [
      'localhost',
      '127.0.0.1',
      '*.run.app',
      '**.run.app',
      '*.aistudio.google.com',
      '**.aistudio.google.com',
    ],
    images: {
      unoptimized: true,
    },
    env: {
      NEXT_PUBLIC_GOOGLE_MAPS_API_KEY:
        process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
        process.env.VITE_GOOGLE_MAPS_API_KEY ||
        '',
    },
  };
}
