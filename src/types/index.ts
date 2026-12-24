export type Chapter = { at: number; title: string };

export interface Shot {
  image: string;
  title: string;
  caption: string;
  compare?: { image: string; left: string; right: string };
}

export interface Project {
  id: string;
  title: string;
  category: '渲染' | 'Shader' | '动画' | '工具开发';
  tools: string[];
  description: string;
  role: string;
  cover: string;
  featured?: number;
  hero?: { order: number; image: string };
  chapters?: Chapter[];
  shots: Shot[];
  notes: [string, string][];
  credit: string;
  source?: { url: string; label: string };
}
