import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import { readFileSync } from 'node:fs';
import { normalizePath } from 'vite';
import { join } from 'node:path';
import { projectPath } from './src/data/routes';
import type { Project } from './src/types';
import { readCatalog } from './scripts/catalog.mjs';
import { studioApi } from './scripts/studio-api.mjs';

const base = '/TAfolio/';
const publicSite = 'https://d-reaming.github.io' + base;
const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// This single catalogue drives the React pages, the image manifest and the share pages.
function works(studio: boolean): Plugin {
  const name = 'virtual:works';
  const key = '\0' + name;
  const root = process.cwd();
  const folder = normalizePath(join(root, 'works')) + '/';
  let catalog: { projects: Project[]; assets: Map<string, string> };

  return {
    name: 'portfolio-works',
    buildStart() { catalog = readCatalog(root); },
    resolveId(id) { if (id === name) return key; },
    load(id) {
      if (id === key) return 'export default ' + JSON.stringify(catalog.projects);
    },
    configureServer(server) {
      function refresh() {
        catalog = readCatalog(root);
        const module = server.moduleGraph.getModuleById(key);
        if (module) server.moduleGraph.invalidateModule(module);
      }
      if (studio) server.middlewares.use(studioApi(root, base, refresh));
      server.middlewares.use((req, res, next) => {
        const url = (req.url ?? '').split('?')[0];
        const asset = url.startsWith(base) && catalog?.assets.get(url.slice(base.length));
        if (!asset) return next();
        res.setHeader('Content-Type', 'image/webp');
        res.end(readFileSync(asset));
      });
      server.watcher.on('all', (_, path) => {
        const file = normalizePath(path);
        if (!file.startsWith(folder) || file.startsWith(folder + '.') || !file.endsWith('/project.json')) return;
        try {
          refresh();
          if (!studio) server.ws.send({ type: 'full-reload' });
        } catch (error) { server.config.logger.error(String(error)); }
      });
    },
    generateBundle() {
      for (const [fileName, path] of catalog.assets) {
        this.emitFile({ type: 'asset', fileName, source: readFileSync(path) });
      }
      for (const p of catalog.projects) {
        const route = base + '#' + projectPath(p.id);
        const title = escape(p.title) + ' · d-reaming · 技术美术作品集';
        const description = escape(p.description);
        const image = publicSite + 'images/studies/' + p.cover + '.webp';
        const page = 'projects/' + p.id + '/';
        this.emitFile({
          type: 'asset',
          fileName: page + 'index.html',
          source: `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${publicSite + page}">
  <meta property="og:image" content="${image}">
  <meta name="twitter:card" content="summary_large_image">
  <script>window.location.replace(${JSON.stringify(route)})</script>
</head>
<body>
  <main>
    <h1>${escape(p.title)}</h1>
    <p>${description}</p>
    <img src="${image}" alt="${escape(p.title)}" style="max-width:100%">
    <p>${escape(p.role)}</p>
    <a href="${route}">查看完整项目</a>
  </main>
</body>
</html>`,
        });
      }
    },
  };
}

export default defineConfig(({ mode, command }) => ({
  base,
  server: {
    cors: false,
    watch: { ignored: ['**/.studio/**'] },
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.studio/**'] },
  },
  plugins: [react(), tsconfigPaths(), works(mode === 'studio' && command === 'serve')],
}));
