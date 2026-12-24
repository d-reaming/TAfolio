import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import { existsSync } from 'node:fs';
import { projectPath, projects } from './src/data/projects';

const base = '/TAfolio/';
const publicSite = 'https://d-reaming.github.io' + base;
const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// Link preview crawlers don't see the hash route used by existing résumé links.
function projectPreviews(): Plugin {
  return {
    name: 'project-previews',
    apply: 'build',
    generateBundle() {
      for (const p of projects) {
        const shots = p.shots.flatMap(s => s.compare ? [s.image, s.compare.image] : [s.image]);
        const media = [p.cover, ...shots, ...(p.hero ? [p.hero.image] : [])];
        for (const file of ['covers/' + p.cover, ...media.map(image => 'studies/' + image)]) {
          if (!existsSync('public/images/' + file + '.webp')) this.error('Missing project image: ' + file);
        }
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

export default defineConfig({
  base,
  plugins: [react(), tsconfigPaths(), projectPreviews()],
});
