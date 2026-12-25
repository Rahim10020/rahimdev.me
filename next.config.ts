import type { NextConfig } from "next";

const NEW_SITE_URL = "https://rahim-dev-me.vercel.app";

const nextConfig: NextConfig = {
  // Configuration pour le déploiement sur Vercel
  output: 'standalone',

  // Optimisations d'images
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Headers de sécurité
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      // Le CV reste ouvrable par son lien, sans sortir dans les moteurs de recherche.
      {
        source: '/resume.pdf',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },

  // Ce portfolio est remplacé par le nouveau (dépôt rahim.design) : chaque page
  // y renvoie définitivement. L'ordre compte, la première règle qui correspond gagne.
  async redirects() {
    const pages = [
      { source: '/projects/focusly-work/:rest*', destination: '/projects/focusly' },
      { source: '/projects/pixelpulse-blog/:rest*', destination: '/projects/pixelpulse' },
      // Les autres projets n'ont pas de page sur le nouveau site.
      { source: '/projects/:rest*', destination: '/projects' },
      { source: '/sitemap.xml', destination: '/sitemap.xml' },
      // Tout le reste va à l'accueil, sauf le CV et robots.txt, qui restent servis ici.
      { source: '/:path((?!resume\\.pdf$|robots\\.txt$).*)', destination: '/' },
    ];

    return pages.map(({ source, destination }) => ({
      source,
      destination: `${NEW_SITE_URL}${destination}`,
      permanent: true,
    }));
  },

  // Configuration expérimentale pour de meilleures performances
  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
  },

  // Configuration du compilateur
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
