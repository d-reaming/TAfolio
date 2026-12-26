import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ArrowLeftRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { Shot } from '../../types';
import { imageUrl } from '../../data/projects';
import Dialog from '../Dialog';

interface FrameProps {
  shot: Shot;
  split: number;
  setSplit: (split: number) => void;
  zoom?: () => void;
}

function Frame({ shot, split, setSplit, zoom }: FrameProps) {
  const compare = shot.compare;
  const portrait = shot.portrait;
  return <div className={'frame' + (compare ? ' comparison' : '') + (portrait && zoom ? ' portrait' : '')}>
    <img src={imageUrl(shot.image)} alt={shot.title + (compare ? ' · ' + compare.left : '')} />
    {compare && <>
      <img className="after" src={imageUrl(compare.image)} alt={compare.right} style={{ clipPath: 'inset(0 0 0 ' + split + '%)' }} />
      <span className="before-label">{compare.left}</span><span className="after-label">{compare.right}</span>
      <div className="divider" style={{ left: split + '%' }}><ArrowLeftRight size={17} /></div>
      <input type="range" min={0} max={100} aria-label={compare.left + '与' + compare.right + '画面对比'}
        aria-valuetext={compare.left + '占 ' + split + '%'} value={split} onChange={e => setSplit(Number(e.target.value))} />
    </>}
    {zoom && <button className="icon-button zoom" aria-label="放大当前图片" onClick={zoom}><Maximize2 size={17} /></button>}
  </div>;
}

export default function Gallery({ shots }: { shots: Shot[] }) {
  const [index, setIndex] = useState(0);
  const [large, setLarge] = useState(false);
  const [split, setSplit] = useState(50);
  const shot = shots[index];
  function select(next: number) {
    setSplit(50);
    setIndex(next);
  }
  const move = (by: number) => select((index + by + shots.length) % shots.length);

  function keyControl(event: KeyboardEvent) {
    if (event.target instanceof HTMLInputElement) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      event.stopPropagation();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  const controls = shots.length === 1 ? <div className="gallery-caption"><p>{shot.title}</p></div> : <div className="gallery-caption">
    <button className="icon-button" aria-label="上一张图片" onClick={() => move(-1)}><ChevronLeft size={18} /></button>
    <p aria-live="polite"><span>{index + 1} / {shots.length}</span>{shot.title}</p>
    <button className="icon-button" aria-label="下一张图片" onClick={() => move(1)}><ChevronRight size={18} /></button>
  </div>;

  return <section className="gallery" aria-label="项目图集" onKeyDown={keyControl}>
    <Frame shot={shot} split={split} setSplit={setSplit} zoom={() => setLarge(true)} />
    {controls}
    <p className="caption">{shot.caption}</p>
    {shots.length > 1 && <div className="shot-list">
      {shots.map((s, i) => <button key={s.title} aria-pressed={i === index} onClick={() => select(i)}>
        <span>{s.compare && <ArrowLeftRight size={13} />}{s.title}</span>
      </button>)}
    </div>}
    {large && <Dialog label="放大查看" className="large-dialog" onClose={() => setLarge(false)}>
      <div className="dialog-head">
        {controls}
        <button className="icon-button close" data-initial onClick={() => setLarge(false)} aria-label="退出大图"><X /></button>
      </div>
      <Frame shot={shot} split={split} setSplit={setSplit} />
      <p className="caption">{shot.caption}</p>
    </Dialog>}
  </section>;
}
