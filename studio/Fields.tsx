import { ArrowDown, ArrowUp, ImagePlus, Minus, Plus, X } from 'lucide-react';
import { useRef, type ReactNode } from 'react';
import { categories, imageUrl } from '../src/data/projects';
import { personalInfo } from '../src/data/personal';
import { firstFeature, firstSlide, firstWork, move, type Form } from './model';
import { maxFeatured, maxSlides } from '../scripts/rules.mjs';

export type FieldsProps = { form: Form; change: (update: Partial<Form>) => void };

export function Field({ label, value, onChange, placeholder, rows, hint, disabled, list }: {
  label: string; value: string; onChange: (value: string) => void;
  placeholder?: string; rows?: number; hint?: string; disabled?: boolean; list?: string;
}) {
  const props = { 'aria-label': label, value, placeholder, disabled, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value) };
  return <label className="field">
    <span>{label}</span>
    {rows ? <textarea {...props} rows={rows} /> : <input {...props} list={list} />}
    {hint && <small>{hint}</small>}
  </label>;
}

export function Check({ checked, onChange, children }: {
  checked: boolean; onChange: (checked: boolean) => void; children: ReactNode;
}) {
  return <label className="choice">
    <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />{children}
  </label>;
}

export function FilePicker({ children, multiple, receive, label }: {
  children: ReactNode; multiple?: boolean; receive: (files: File[]) => void; label: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return <>
    <input hidden ref={ref} type="file" aria-label={label} multiple={multiple} accept="image/png,image/jpeg,image/webp"
      onChange={e => { const files = Array.from(e.currentTarget.files); e.currentTarget.value = ''; if (files.length) receive(files); }} />
    <button type="button" className="pick" onClick={() => ref.current?.click()}><ImagePlus size={16} />{children}</button>
  </>;
}

export function RowHead({ title, index, count, onMove }: { title: string; index: number; count: number; onMove: (d: number) => void }) {
  const name = title + ' ' + (index + 1);
  return <div className="row-head">
    <strong>{name}</strong>
    <button aria-label={'上移' + name} disabled={!index} onClick={() => onMove(-1)}><ArrowUp size={16} /></button>
    <button aria-label={'下移' + name} disabled={index === count - 1} onClick={() => onMove(1)}><ArrowDown size={16} /></button>
    <button aria-label={'移除' + name} onClick={() => {
      if (window.confirm('从本次编辑中移除「' + name + '」？')) onMove(0);
    }}><X size={17} /></button>
  </div>;
}

export function Basics({ form: f, change, existing }: FieldsProps & { existing: boolean }) {
  return <section className="form-section">
    <h2><i>01</i>作品信息</h2>
    <div className="pair">
      <Field label="作品名称" value={f.title} onChange={title => change({ title })} placeholder="例如 体积云渲染" />
      <Field label="网址代号" value={f.id} disabled={existing} onChange={id => change({ id: id.toLowerCase() })}
        placeholder="volumetric-clouds" hint={existing ? '保留原来的分享链接' : '小写英文、数字和中划线，加入后固定'} />
    </div>
    <div className="pair">
      <Field label="分类" value={f.category} onChange={category => change({ category })} list="types"
        placeholder="选择或输入新分类" />
      <datalist id="types">{categories.slice(1).map(c => <option key={c} value={c} />)}</datalist>
      <Field label="使用工具" value={f.tools} onChange={tools => change({ tools })} placeholder="Unity，HLSL" hint="用逗号分隔，卡片显示前两项" />
    </div>
    <Field label="卡片简介" value={f.description} onChange={description => change({ description })} rows={2}
      placeholder="用一两句话说清画面效果或工具用途。" />
    <Field label="负责内容" value={f.role} onChange={role => change({ role })} rows={3}
      placeholder="写出你具体负责的材质、系统或工具。" />
  </section>;
}

export function Breakdown({ form: f, change }: FieldsProps) {
  const note = (i: number, field: number, value: string) => {
    const notes = [...f.notes];
    notes[i] = [...notes[i]];
    notes[i][field] = value;
    change({ notes });
  };
  return <section className="form-section">
    <h2><i>03</i>技术拆解</h2>
    {f.notes.map(([title, text], i) => <div key={i} className="entry">
      <RowHead title="亮点" index={i} count={f.notes.length} onMove={d => change({ notes: move(f.notes, i, d) })} />
      <Field label="亮点标题" value={title} onChange={v => note(i, 0, v)} placeholder="例如 用深度差控制岸线白沫" />
      <Field label="实现方法" rows={3} value={text} onChange={v => note(i, 1, v)} placeholder="遇到了什么问题，怎样实现，结果如何？" />
    </div>)}
    <button className="add" onClick={() => change({ notes: [...f.notes, ['', '']] })}><Plus size={17} />添加亮点</button>
    <Field label="制作说明" rows={2} value={f.credit} onChange={credit => change({ credit })}
      placeholder="注明素材来源、协作分工或运行环境。" />
    <Check checked={!!f.source} onChange={on => change({ source: on ? { label: '', url: '' } : undefined })}>附工程或参考链接</Check>
    {f.source && <div className="pair">
      <Field label="链接名称" value={f.source.label} onChange={label => change({ source: { ...f.source, label } })} />
      <Field label="链接地址" value={f.source.url} placeholder="https://" onChange={url => change({ source: { ...f.source, url } })} />
    </div>}
  </section>;
}

export function VideoFields({ form: f, change }: FieldsProps) {
  const update = (i: number, key: string, value: string) =>
    change({ chapters: f.chapters.map((c, n) => n === i ? { ...c, [key]: value } : c) });
  return <section className="form-section">
    <h2><i>04</i>演示视频 <small>选填</small></h2>
    <div className="modes" role="group" aria-label="视频来源">
      {([['none', '暂不添加'], ['single', '独立 B 站视频'], ['reel', '作品集锦片段']] as const).map(([mode, label]) =>
        <button key={mode} aria-pressed={mode === f.videoMode} onClick={() => change({ videoMode: mode })}>{label}</button>)}
    </div>
    {f.videoMode === 'single' && <Field label="B 站视频链接或 BV 号" value={f.video || ''} onChange={video => change({ video })}
      placeholder="https://www.bilibili.com/video/BV…" hint="默认从头播放。可单独添加片段，设置起点。" />}
    {f.videoMode === 'reel' && <p className="helper">当前集锦 {personalInfo.reel} · {personalInfo.duration}，新片段会按时间排入集锦。</p>}
    {f.videoMode !== 'none' && <>
      {f.chapters.map((c, i) => <div className="chapter-edit" key={i}>
        <Field label="起点" value={c.time} placeholder="00:30" onChange={v => update(i, 'time', v)} />
        <Field label="片段名称" value={c.title} onChange={v => update(i, 'title', v)} />
        <button className="tool" aria-label={'移除片段 ' + (i + 1)} onClick={() => change({ chapters: move(f.chapters, i, 0) })}><Minus size={16} /></button>
      </div>)}
      <button className="add" onClick={() => change({ chapters: [...f.chapters, { time: '', title: '' }] })}><Plus size={17} />添加片段</button>
    </>}
  </section>;
}

function Order({ label, value, first, onChange }: { label: string; value: number; first: number; onChange: (n: number) => void }) {
  return <label className="sort-field">{label}
    <input type="number" step={1} value={value ?? ''} onChange={e => onChange(e.target.value ? Number(e.target.value) : null)} />
    <button className="text-link" onClick={e => { e.preventDefault(); onChange(first); }}>移到最前</button>
  </label>;
}

export function DisplayFields({ form: f, change, uploadHero }: FieldsProps & { uploadHero: (files: File[]) => void }) {
  return <section className="form-section">
    <h2><i>05</i>展示位置</h2>
    <p className="helper">全部作品都会进入作品页。首页显示排在前 {maxFeatured} 的精选和前 {maxSlides} 张作品轮播。</p>
    <Check checked={f.featured != null} onChange={on => change({ featured: on ? firstFeature : undefined })}>加入首页精选</Check>
    <Check checked={!!f.hero} onChange={on => change({ hero: on ? { image: '', order: firstSlide } : undefined })}>加入首页轮播</Check>
    {f.hero && <div className="inline">
      {f.hero.image && <img alt="轮播图" src={imageUrl(f.hero.image)} />}
      <FilePicker label="选择轮播图" receive={uploadHero}>单独选择轮播图</FilePicker>
      {f.hero.image ? <button className="text-link" onClick={() => change({ hero: { ...f.hero, image: '' } })}>改用封面</button>
        : <small>默认使用封面</small>}
    </div>}
    <Check checked={!!f.skill} onChange={on => change({ skill: on ? { name: '', tools: f.tools.split(/[,，、]/).map(s => s.trim()).filter(Boolean).join(' · ') } : undefined })}>列入「关于我」的技术与项目</Check>
    {f.skill && <div className="pair">
      <Field label="技术方向" value={f.skill.name} placeholder="环境渲染" onChange={name => change({ skill: { ...f.skill, name } })} />
      <Field label="工具说明" value={f.skill.tools} onChange={tools => change({ skill: { ...f.skill, tools } })} />
    </div>}
    <details>
      <summary>调整排序</summary>
      <p className="helper">数字越小越靠前。新作品默认排在最前。</p>
      <Order label="作品页" value={f.order} first={firstWork} onChange={order => change({ order })} />
      {f.featured != null && <Order label="首页精选" value={f.featured} first={firstFeature} onChange={featured => change({ featured })} />}
      {f.hero && <Order label="首页轮播" value={f.hero.order} first={firstSlide} onChange={order => change({ hero: { ...f.hero, order } })} />}
    </details>
  </section>;
}
