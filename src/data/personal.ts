export const personalInfo = {
  name: '宣梦浩',
  title: '技术美术',
  school: '华南理工大学',
  major: '软件工程',
  period: '2024.09 — 2028.06',
  email: '1342248741@qq.com',
  github: 'https://github.com/d-reaming',
  resume: import.meta.env.BASE_URL + 'resume.pdf',
  reel: 'BV146ksz3Eou',
  duration: '03:29',
};

export function videoLink(at = 0) {
  return 'https://www.bilibili.com/video/' + personalInfo.reel + '/?t=' + at;
}

export const timecode = (seconds: number) =>
  [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
