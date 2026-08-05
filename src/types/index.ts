export interface Project {
  id: string;
  title: string;
  course: string;
  category: string;
  description: string;
  detailedDescription: string;
  thumbnail: string;
  images: string[];
  videoUrl?: string;          // B站/YouTube 嵌入链接
  outcomes: string[];
  semester: string;
  links?: {
    label: string;
    url: string;
  }[];
}

export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface Experience {
  role: string;
  course: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Education {
  school: string;
  degree: string;
  major: string;
  period: string;
}

export interface ContactInfo {
  email: string;
  github: string;
  linkedin?: string;
  wechat?: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  avatar: string;
  bio: string;
  showreelUrl?: string;       // 作品集统一Showreel视频链接 (B站/YouTube embed)
  skills: Skill[];
  experiences: Experience[];
  education: Education[];
  contact: ContactInfo;
}
