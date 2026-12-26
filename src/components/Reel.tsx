import { useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { personalInfo, timecode, videoLink } from '../data/personal';
import { chapters } from '../data/projects';
import Dialog from './Dialog';
import type { Chapter } from '../types';

interface Clip {
  chapters?: Chapter[];
  video?: string;
}

export default function Reel({ start, onClose, video, chapters: parts }: Clip & { start: number; onClose: () => void }) {
  const [at, setAt] = useState(start);
  const independent = video && video !== personalInfo.reel;
  const videoChapters = independent ? parts ?? [] : chapters;
  const chapter = videoChapters.find(c => c.at === at);
  const label = independent ? '项目演示' : '作品集锦';
  const url = 'https://player.bilibili.com/player.html?bvid=' + (video ?? personalInfo.reel) +
    '&page=1&danmaku=0&autoplay=1&t=' + at;
  const buttons = videoChapters[0]?.at === 0 ? videoChapters : [{ at: 0, title: '从头播放' }, ...videoChapters];

  return <Dialog label={label} className="reel-dialog" onClose={onClose}>
    <div className="dialog-head">
      <h2>{label}</h2>
      <a className="external" href={videoLink(at, video)} target="_blank" rel="noreferrer">在 B 站观看 <ArrowUpRight size={16} /></a>
      <button className="icon-button close" data-initial onClick={onClose} aria-label="关闭视频"><X /></button>
    </div>
    <div className="dialog-scroll">
      <div className="player">
        <iframe key={at} title={label + ' · ' + (chapter?.title ?? '完整播放')} src={url}
          allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
      </div>
      {buttons.length > 1 && <div className="chapter-list" aria-label="选择视频片段">
        {buttons.map(c =>
          <button key={c.at} onClick={() => setAt(c.at)} aria-pressed={at === c.at}>
            <span>{timecode(c.at)}</span>{c.title}
          </button>)}
      </div>}
    </div>
  </Dialog>;
}

export function PlayReel({ chapters: parts, video }: Clip) {
  const [start, setStart] = useState<number | null>(null);
  return <>
    {parts ? <div className="chapter-buttons">
      {parts.map(c => <button key={c.at} onClick={() => setStart(c.at)}
        aria-label={'观看' + c.title + '，从 ' + timecode(c.at) + ' 开始'}>
        <Play size={13} fill="currentColor" />{c.title}<span>{timecode(c.at)}</span>
      </button>)}
    </div> : <button className="button solid" onClick={() => setStart(0)}>
      <span className="play-icon"><Play size={13} strokeWidth={1.5} fill="currentColor" /></span>播放作品集锦 <span className="duration">{personalInfo.duration}</span>
    </button>}
    {start !== null && <Reel start={start} video={video} chapters={parts} onClose={() => setStart(null)} />}
  </>;
}
