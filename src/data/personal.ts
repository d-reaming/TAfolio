import reel from './reel.json';

export const timecode = (seconds: number) =>
  [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');

export const personalInfo = {
  name: 'd-reaming',
  realName: '宣梦浩',
  download: 'd-reaming_技术美术简历.pdf',
  title: '技术美术',
  school: '华南理工大学',
  major: '软件工程',
  period: '2024.09 — 2028.06',
  email: '1342248741@qq.com',
  github: 'https://github.com/d-reaming',
  resume: import.meta.env.BASE_URL + 'resume.pdf',
  reel: reel.bvid,
  duration: timecode(reel.seconds),
};

export function videoLink(at = 0, bvid = personalInfo.reel) {
  return 'https://www.bilibili.com/video/' + bvid + '/?t=' + at;
}
