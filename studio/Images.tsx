import { useState } from 'react';
import { CheckCircle2, Images } from 'lucide-react';
import { imageUrl } from '../src/data/projects';
import type { Shot } from '../src/types';
import { Check, Field, FilePicker, RowHead, type FieldsProps } from './Fields';
import { move, prepareImage } from './model';

type Props = FieldsProps & { process: (job: () => Promise<void>) => void; busy: boolean };
export default function ImageFields({ form: f, change, process, busy }: Props) {
  const [dragging, setDragging] = useState(false);
  function add(files: File[]) {
    if (!files.length || busy) return;
    process(async () => {
      const shots = [...f.shots];
      for (const file of files) {
        const image = await prepareImage(file);
        shots.push({ ...image, title: '', caption: '' });
        change({ shots: [...shots], cover: f.cover || shots[0].image });
      }
    });
  }
  function update(i: number, patch: Partial<Shot>) {
    const shots = f.shots.map((s, n) => i === n ? { ...s, ...patch } : s);
    const cover = f.cover === f.shots[i].image && patch.image ? patch.image : f.cover;
    change({ shots, cover });
  }
  function chooseCover(image: string) {
    if (image.startsWith('draft/')) return change({ cover: image });
    // A previously published gallery image might not have a card thumbnail yet.
    process(async () => {
      const file = await fetch(imageUrl(image));
      if (!file.ok) throw new Error('找不到原图。');
      change({ cover: (await prepareImage(await file.blob())).image });
    });
  }
  return <section className="form-section">
    <h2><i>02</i>作品图集</h2>
    <div className={'image-drop' + (dragging ? ' dragging' : '')}
      onDragOver={e => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)}
      onDrop={e => { e.preventDefault(); setDragging(false); add(Array.from(e.dataTransfer.files)); }}>
      <Images size={28} />
      <FilePicker multiple label="添加作品图" receive={add}>选择图片或拖到这里</FilePicker>
      <small>支持多选 PNG、JPG、WebP，首图自动作为封面</small>
    </div>
    <div className="inline">
      {f.cover && <img src={imageUrl(f.cover)} alt="当前封面" />}
      <FilePicker label="选择独立封面" receive={files => process(async () => change({ cover: (await prepareImage(files[0])).image }))}>单独选择封面</FilePicker>
      <small>建议横图，比例 16 ∶ 9</small>
    </div>
    {f.shots.map((s, i) => <div key={i} className="entry">
      <RowHead title="图片" index={i} count={f.shots.length} onMove={d => {
        const shots = move(f.shots, i, d);
        const cover = !d && s.image === f.cover ? shots[0]?.image || '' : f.cover;
        if (cover && cover !== f.cover && !cover.startsWith('draft/')) {
          change({ shots, cover: '' });
          chooseCover(cover);
        } else change({ shots, cover });
      }} />
      <div className="shot-fields">
        <div className="picture">
          <img alt={'作品图 ' + (i + 1)} src={imageUrl(s.image)} />
          <FilePicker label={'更换作品图 ' + (i + 1)} receive={files => process(async () => {
            const next = await prepareImage(files[0]);
            update(i, { image: next.image, portrait: next.portrait });
          })}>更换图片</FilePicker>
          {s.image === f.cover ? <span className="marked"><CheckCircle2 size={15} />当前封面</span>
            : <button className="text-link" onClick={() => chooseCover(s.image)}>设为封面</button>}
        </div>
        <div className="image-info">
          <Field label="图片标题" value={s.title} onChange={title => update(i, { title })} placeholder="例如 白沫范围" />
          <Field label="画面说明" value={s.caption} rows={2} onChange={caption => update(i, { caption })} placeholder="这张图里可以看到什么？" />
        </div>
      </div>
      <div className="inline">
        <Check checked={!!s.compare} onChange={on => update(i, { compare: on ? { image: '', left: '关闭', right: '开启' } : undefined })}>滑动对比</Check>
        <Check checked={!!s.portrait} onChange={on => update(i, { portrait: on || undefined })}>竖图布局</Check>
      </div>
      {s.compare && <div className="comparison-input">
        <div className="inline">
          {s.compare.image && <img src={imageUrl(s.compare.image)} alt={'对比图 ' + (i + 1)} />}
          <FilePicker label={'选择对比图 ' + (i + 1)} receive={files => process(async () => {
            const next = await prepareImage(files[0]);
            update(i, { compare: { ...s.compare, image: next.image } });
          })}>{s.compare.image ? '更换对比图' : '选择对比图'}</FilePicker>
          <small>建议使用同机位、同比例画面</small>
        </div>
        <div className="pair">
          <Field label="左侧标签" value={s.compare.left} onChange={left => update(i, { compare: { ...s.compare, left } })} />
          <Field label="右侧标签" value={s.compare.right} onChange={right => update(i, { compare: { ...s.compare, right } })} />
        </div>
      </div>}
    </div>)}
    {f.shots.length > 0 && <FilePicker multiple label="继续添加作品图" receive={add}>继续添加作品图</FilePicker>}
  </section>;
}
