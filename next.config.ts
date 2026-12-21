import type { NextConfig } from "next";

// Next sérialise ces règles dans le serveur standalone pendant le build.
// Ne jamais attribuer une version inconnue ou fournie seulement à l'exécution.
const buildSha = process.env.GIT_COMMIT_SHA;
const commitSha = buildSha?.length === 40 && /^[a-f0-9]{40}$/.test(buildSha) ? buildSha : undefined;

// Redirections 301 : pages d'accès à l'application et anciennes adresses. Le domaine est un placeholder
// (voir SITE_DOMAIN dans src/lib/site.ts) ; ce fichier ne peut pas importer l'alias « @/ ».
const legacyRedirects: [string, string][] = [
  ["/index.html", "/"],
  // Accès clients : vers l'application
  ["/login", "https://app.docupro.cloud/login"],
  ["/connexion", "https://app.docupro.cloud/login"],
];

const nextConfig: NextConfig = {
  output: "standalone",
  // Empêche `next dev` de réécrire AGENTS.md (règles d'agents générées par Next)
  agentRules: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Politique en mode rapport seulement : rien n'est bloqué, les écarts sont seulement signalés par le navigateur.
          // Hôtes listés d'après le code : Umami (analytics.allianceconsultants.net), Google Analytics (après consentement),
          // polices Google, Calendly (prise de rendez-vous). Le reste (images, formulaires, chat) passe par le même site.
          {
            key: "Content-Security-Policy-Report-Only",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://analytics.allianceconsultants.net https://www.googletagmanager.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' data: https://fonts.gstatic.com",
              "img-src 'self' data: blob: https:",
              "connect-src 'self' https://analytics.allianceconsultants.net https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
              "frame-src https://calendly.com",
              "worker-src 'self' blob:",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
          ...(commitSha ? [{ key: "x-commit-sha", value: commitSha }] : []),
        ],
      },
    ];
  },
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({ source, destination, statusCode: 301 as const }));
  },
};

export default nextConfig;
