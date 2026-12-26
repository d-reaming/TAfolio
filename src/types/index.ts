export type Chapter = { at: number; title: string };

export interface Shot {
  image: string;
  title: string;
  caption: string;
  portrait?: boolean;
  compare?: { image: string; left: string; right: string };
}

export interface Project {
  id: string;
  order: number;
  title: string;
  category: string;
  tools: string[];
  description: string;
  role: string;
  cover: string;
  featured?: number;
  hero?: { order: number; image: string };
  video?: string;
  chapters?: Chapter[];
  shots: Shot[];
  notes: [string, string][];
  credit: string;
  source?: { url: string; label: string };
  skill?: { name: string; tools: string };
  demo?: 'strafe';
}
