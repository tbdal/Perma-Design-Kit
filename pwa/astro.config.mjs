// @ts-check
import { readFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// Local self-signed dev cert (see pwa/.certs/README.md). Not committed —
// generate it per-machine. Falls back to plain HTTP if absent, so `npm run
// dev` still works out of the box on a fresh clone.
const certDir = fileURLToPath(new URL('./.certs/', import.meta.url));
const keyPath = certDir + 'dev-key.pem';
const certPath = certDir + 'dev-cert.pem';
const httpsConfig = existsSync(keyPath) && existsSync(certPath)
  ? { key: readFileSync(keyPath), cert: readFileSync(certPath) }
  : undefined;

// Build id shown on /fehler-melden/ and in debug files: short commit + date.
let pdkVersion = 'dev';
try { pdkVersion = `${execSync('git rev-parse --short HEAD').toString().trim()}-${new Date().toISOString().slice(0, 10)}`; } catch {}
// Builds that contain the private expert module (src/expert/, its own git
// repo on the VPS) add its commit: "abc1234+x9f8e7d6-2026-10-05".
if (existsSync(fileURLToPath(new URL('./src/expert/.git', import.meta.url)))) {
  try {
    const x = execSync('git rev-parse --short HEAD', { cwd: fileURLToPath(new URL('./src/expert/', import.meta.url)) }).toString().trim();
    pdkVersion = pdkVersion.replace(/^([^-]+)/, `$1+x${x}`);
  } catch {}
}

// Chunks containing private expert code go to /x/ — nginx serves that path
// only with a valid login cookie (server/nginx/permadesignkit.org.conf).
// Everything else keeps Astro's own naming (_astro/<name>.<hash>.js).
// scripts/check-private.mjs verifies the split after each build.
const isExpertModule = (/** @type {string} */ id) => /[\\/]src[\\/]expert[\\/]/.test(id);
const chunkName = (/** @type {string} */ name) => name.replace(/[^\w.\-/]/g, '_');

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://permaculture-guild-designer.netlify.app',
  devToolbar: { enabled: false },
  // Short link as written on the Kompost board (/Kompost); the page itself is src/pages/kompost.astro.
  redirects: { '/Kompost': '/kompost/' },

  vite: {
    plugins: [tailwindcss()],
    define: { __PDK_VERSION__: JSON.stringify(pdkVersion) },
    // Astro inlines processed <script>s smaller than this limit into the
    // HTML, which the production CSP (script-src without 'unsafe-inline')
    // silently blocks — the dev server sends no CSP, so it only breaks live.
    // PDK_NOMINIFY=1 keeps function names in the build (for profiling).
    build: { assetsInlineLimit: 0, ...(process.env.PDK_NOMINIFY ? { minify: false } : {}) },
    environments: {
      client: {
        build: {
          rolldownOptions: {
            output: {
              chunkFileNames: (chunk) =>
                `${chunk.moduleIds.some(isExpertModule) ? 'x' : '_astro'}/${chunkName(chunk.name)}.[hash].js`,
            },
          },
        },
      },
    },
    server: {
      https: httpsConfig,
      // Forwards /api/plant-proxy to the standalone proxy process (see
      // server/plant-proxy-server.mjs) so the frontend can keep calling a
      // relative path — matches how the old netlify.toml redirect worked,
      // just without Netlify. xfwd forwards the real client IP so the
      // proxy's own rate limiter sees actual visitors, not just this dev
      // server's address.
      proxy: {
        // Expert mode: login, accounts, feature table (server/auth.mjs, same process).
        '^/api/(auth|admin|x)/|^/api/features$': {
          target: `http://127.0.0.1:${process.env.PLANT_PROXY_PORT || 8787}`,
          changeOrigin: true,
          xfwd: true,
        },
        '/api/plant-proxy': {
          target: `http://127.0.0.1:${process.env.PLANT_PROXY_PORT || 8787}`,
          changeOrigin: true,
          xfwd: true,
        },
        // Terrain tiles come via our own server in production (nginx cache,
        // see server/nginx/permadesignkit.org.conf); in dev go straight to the bucket.
        '/geo/climate': {
          target: 'https://archive-api.open-meteo.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/geo\/climate/, '/v1/archive'),
        },
        '/geo/terrain': {
          target: 'https://s3.amazonaws.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/geo\/terrain/, '/elevation-tiles-prod/terrarium'),
        },
      },
    },
  },
});