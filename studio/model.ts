import type { Project, Shot } from '../src/types';
import { projects } from '../src/data/projects';
import { timecode } from '../src/data/personal';
import reel from '../src/data/reel.json';
import { byOrder, parseSeconds, parseVideo, projectIssues } from '../scripts/rules.mjs';

export const base = import.meta.env.BASE_URL;
export const first = (items: number[]) => Math.min(1, ...items) - 1;
export const firstFeature = first(projects.map(p => p.featured).filter(n => n != null));
export const firstSlide = first(projects.filter(p => p.hero).map(p => p.hero.order));
export const firstWork = Math.min(...projects.map(p => p.order)) - 10;

export type Form = Omit<Project, 'tools' | 'chapters'> & {
  tools: string;
  videoMode: 'none' | 'reel' | 'single';
  chapters: { time: string; title: string }[];
};
export interface Draft {
  key: string;
  original?: Project;
  form: Form;
  revision?: string;
  updated?: number;
}

export function newDraft(original?: Project): Draft {
  const p: Project = original || {
    id: '', title: '', category: '', tools: [], order: firstWork, cover: '',
    description: '', role: '', shots: [], notes: [['', '']], credit: '',
  };
  const form: Form = {
    ...p, tools: p.tools.join('，'),
    chapters: p.chapters?.map(c => ({ time: timecode(c.at), title: c.title })) || [],
    videoMode: p.video ? 'single' : p.chapters ? 'reel' : 'none',
  };
  if (p.hero && p.hero.image === p.cover) form.hero = { ...p.hero, image: '' };
  return { key: crypto.randomUUID(), original, form };
}

export function asProject(form: Form): Project {
  const { videoMode, chapters, video, ...data } = form;
  const project: Project = {
    ...data,
    id: form.id.trim(), title: form.title.trim(), category: form.category.trim(),
    tools: form.tools.split(/[,，、\n]/).map(t => t.trim()).filter(Boolean),
    description: form.description.trim(), role: form.role.trim(), credit: form.credit.trim(),
    shots: form.shots.map(s => ({
      ...s, title: s.title.trim(), caption: s.caption.trim(),
      ...(s.compare && { compare: { ...s.compare, left: s.compare.left.trim(), right: s.compare.right.trim() } }),
    })),
    notes: form.notes.map(([title, text]) => [title.trim(), text.trim()]),
  };
  if (videoMode === 'single') project.video = parseVideo(video || '');
  if (videoMode !== 'none') {
    project.chapters = chapters.map(c => ({ at: parseSeconds(c.time), title: c.title.trim() }));
    if (!chapters.length && videoMode === 'single') project.chapters.push({ at: 0, title: '完整演示' });
  }
  if (project.hero && !project.hero.image) project.hero = { ...project.hero, image: project.cover };
  return project;
}

export function check(project: Project, original?: Project): string[] {
  const issues = projectIssues(project, reel, true);
  if (!original && projects.some(p => p.id === project.id)) issues.unshift('这个网址代号已被使用');
  if (project.chapters && (!project.video || project.video === reel.bvid)) {
    const others = projects.filter(p => p.id !== original?.id && (!p.video || p.video === reel.bvid));
    for (const chapter of project.chapters) {
      const other = others.find(p => p.chapters?.some(c => c.at === chapter.at));
      if (other) issues.push(timecode(chapter.at) + ' 已用于「' + other.title + '」的集锦片段');
    }
  }
  return issues;
}

export function position(project: Project) {
  const all = projects.filter(p => p.id !== project.id).concat(project).sort(byOrder);
  const featured = all.filter(p => p.featured != null).sort((a, b) => a.featured - b.featured);
  const slides = all.filter(p => p.hero).sort((a, b) => a.hero.order - b.hero.order);
  return { index: all.indexOf(project), featured: featured.indexOf(project) + 1, slide: slides.indexOf(project) + 1 };
}

export async function request<T>(action: string, data: unknown = {}): Promise<T> {
  const response = await fetch(base + 'studio-api/' + action, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Portfolio': 'studio' },
    body: JSON.stringify(data),
  });
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('请双击「作品管理.cmd」启动本地录入页。');
  }
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || '操作未完成');
  return result;
}

export async function prepareImage(file: Blob): Promise<Pick<Shot, 'image' | 'portrait'>> {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) throw new Error('请使用 PNG、JPG 或 WebP 截图。');
  let bitmap: ImageBitmap;
  try { bitmap = await createImageBitmap(file); }
  catch { throw new Error('这张图无法打开，请检查文件。'); }
  function resize(edge: number, quality: number) {
    const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext('2d')!;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/webp', quality);
  }
  try {
    const { image } = await request<{ image: string }>('media', { image: resize(1920, 0.9), cover: resize(800, 0.86) });
    return { image, ...(bitmap.height > bitmap.width && { portrait: true }) };
  } finally { bitmap.close(); }
}

export function move<T>(items: T[], index: number, delta: number) {
  const next = [...items];
  const [item] = next.splice(index, 1);
  if (delta) next.splice(index + delta, 0, item);
  return next;
}
