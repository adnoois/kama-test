import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(self), geolocation=(), microphone=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const config: NextConfig = {
  poweredByHeader: false,
  // The parent folder has its own lockfile; pin the workspace root to this app.
  turbopack: { root: import.meta.dirname },
  serverExternalPackages: ['pg', 'pdf-lib', '@electric-sql/pglite'],
  experimental: {
    serverActions: { bodySizeLimit: '12mb' },
    // forbidden() renders app/forbidden.tsx with status 403.
    authInterrupts: true,
  },
  headers: () => Promise.resolve([{ source: '/:path*', headers: securityHeaders }]),
};

export default config;
