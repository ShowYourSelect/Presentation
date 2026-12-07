import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const isOffline = process.env.VITE_OFFLINE === 'true';
  const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
  const base = isOffline
    ? './'
    : process.env.GITHUB_ACTIONS && repoName
      ? `/${repoName}/`
      : '/';

  return {
    base,
    build: isOffline
      ? {
          outDir: 'dist-offline',
          emptyOutDir: true,
          assetsInlineLimit: 100_000_000,
          cssCodeSplit: false,
          rolldownOptions: {
            output: {
              format: 'iife' as const,
            },
          },
        }
      : undefined,
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error || isOffline) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Packages a single self-contained HTML file for offline USB playback (file://)
      {
        name: 'inline-offline-html',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error || !isOffline) {
            return;
          }
          const outDir = path.resolve(__dirname, 'dist-offline');
          const indexPath = path.join(outDir, 'index.html');
          if (!fs.existsSync(indexPath)) {
            return;
          }

          let html = fs.readFileSync(indexPath, 'utf-8');

          // Inline emitted CSS files
          html = html.replace(
            /<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
            (match, href: string) => {
              if (href.startsWith('http://') || href.startsWith('https://')) {
                return match;
              }
              const assetPath = path.resolve(outDir, href.replace(/^\.\//, ''));
              if (!fs.existsSync(assetPath)) {
                return match;
              }
              const css = fs.readFileSync(assetPath, 'utf-8');
              return `<style>${css}</style>`;
            },
          );

          // Inline emitted JS bundle as a standard non-module script for file:// compatibility
          let extractedScript = '';
          html = html.replace(
            /<script[^>]*src="([^"]+)"[^>]*><\/script>/g,
            (match, src: string) => {
              if (src.startsWith('http://') || src.startsWith('https://')) {
                return match;
              }
              const assetPath = path.resolve(outDir, src.replace(/^\.\//, ''));
              if (!fs.existsSync(assetPath)) {
                return match;
              }
              const js = fs
                .readFileSync(assetPath, 'utf-8')
                .replace(/<\/script/gi, '<\\/script');
              extractedScript += `<script>${js}</script>`;
              return '';
            },
          );

          if (extractedScript) {
            html = html.replace('</body>', () => `${extractedScript}</body>`);
          }

          const finalPath = path.join(outDir, 'presentation-offline.html');
          fs.writeFileSync(finalPath, html, 'utf-8');

          // Remove intermediate assets so dist-offline holds only the single file
          const assetsDir = path.join(outDir, 'assets');
          if (fs.existsSync(assetsDir)) {
            fs.rmSync(assetsDir, {recursive: true, force: true});
          }
          if (fs.existsSync(indexPath)) {
            fs.rmSync(indexPath);
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
