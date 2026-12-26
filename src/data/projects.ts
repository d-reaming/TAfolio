import works from 'virtual:works';
import { maxFeatured, maxSlides } from '../../scripts/rules.mjs';
import reel from './reel.json';

export { projectPath } from './routes';

export const imageUrl = (file: string) =>
  import.meta.env.BASE_URL + 'images/studies/' + file + '.webp';

export const coverUrl = (file: string) =>
  import.meta.env.BASE_URL + 'images/covers/' + file + '.webp';

export const shareUrl = (id: string) => import.meta.env.PROD
  ? window.location.origin + import.meta.env.BASE_URL + 'projects/' + encodeURIComponent(id) + '/'
  : window.location.href;

export const projects = works;
export const featured = projects.filter(p => p.featured != null)
  .sort((a, b) => a.featured! - b.featured!).slice(0, maxFeatured);
export const slides = projects.filter(p => p.hero)
  .sort((a, b) => a.hero!.order - b.hero!.order).slice(0, maxSlides);
export const chapters = projects.filter(p => !p.video || p.video === reel.bvid)
  .flatMap(p => p.chapters ?? []).sort((a, b) => a.at - b.at);
export const categories = ['全部', ...new Set(projects.map(p => p.category))];
