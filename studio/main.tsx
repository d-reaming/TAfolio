import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Archive, ArrowUpRight, Check, FilePenLine, Plus, Search } from 'lucide-react';
import { coverUrl, featured, projectPath, projects, slides } from '../src/data/projects';
import { base, newDraft, request, type Draft } from './model';
import Editor from './Editor';
import '../src/index.css';
import './studio.css';

export default function Studio() {
  const [drafts, setDrafts] = useState<Draft[]>();
  const [editor, setEditor] = useState<Draft>();
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const saved = projects.find(p => p.id === new URLSearchParams(location.search).get('saved'));
  useEffect(() => {
    request<Draft[]>('list').then(items => {
      setDrafts(items);
      const key = new URLSearchParams(location.hash.slice(1)).get('draft');
      setEditor(items.find(d => d.key === key));
    }).catch(e => setError(e.message));
  }, []);
  function open(d: Draft) {
    window.scrollTo(0, 0);
    history.replaceState(null, '', d.revision ? '#draft=' + d.key : base + 'studio/');
    setEditor(d);
  }
  async function archive(draft: Draft) {
    if (!confirm('将这份草稿移入本机历史目录？已加入作品集的内容不受影响。')) return;
    try {
      await request('archive', { key: draft.key, revision: draft.revision });
      setDrafts(drafts.filter(d => d.key !== draft.key));
    } catch (e) { setError(e.message); }
  }
  if (editor) return <Editor key={editor.key} initial={editor} />;
  const shown = projects.filter(p => [p.title, p.id, p.category, ...p.tools]
    .join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <header className="desk-top">
      <div className="desk-shell">
        <a className="brand" href={base + 'studio/'}><img src={base + 'favicon.svg'} alt="" /><span>d-reaming</span></a>
        <span className="local-mode">本机编辑</span>
        <a className="text-link" href={base + '#/portfolio'} target="_blank" rel="noreferrer">查看本地网站 <ArrowUpRight size={16} /></a>
      </div>
    </header>
    <main className="desk-shell dashboard">
      <div className="desk-heading">
        <div><p className="eyebrow">Portfolio studio</p><h1>作品管理</h1></div>
        <button className="studio-button dark" onClick={() => open(newDraft())} disabled={!drafts}><Plus size={19} />新增作品</button>
      </div>
      {error && <p className="warning" role="alert">{error}</p>}
      {saved && <div className="saved" role="status"><Check size={18} />
        <span>「{saved.title}」已保存到本地，部署后生效。</span>
        <a className="text-link" target="_blank" rel="noreferrer" href={base + '#' + projectPath(saved.id)}>打开作品 <ArrowUpRight size={15} /></a>
      </div>}
      {!!drafts?.length && <section className="draft-list">
        <h2>草稿 <small>{drafts.length}</small></h2>
        {drafts.map(d => <div key={d.key} className="draft-row">
          <button onClick={() => open(d)}>
            {d.form.cover ? <img src={coverUrl(d.form.cover)} alt="" /> : <FilePenLine size={21} />}
            <span>{d.form.title || '未命名作品'}<small>{d.original ? '修改中' : '新作品'} · {new Date(d.updated).toLocaleString('zh-CN')}</small></span>
          </button>
          <button className="text-link" onClick={() => open(d)}>继续编辑</button>
          <button className="tool" onClick={() => archive(d)} aria-label={'归档草稿 ' + (d.form.title || '未命名作品')} title="归档草稿"><Archive size={16} /></button>
        </div>)}
      </section>}
      <section>
        <div className="library-title">
          <h2>本地作品 <small>{projects.length}</small></h2>
          <label className="studio-search"><Search size={16} />
            <input type="search" aria-label="查找作品" placeholder="查找作品、工具或分类" value={query} onChange={e => setQuery(e.target.value)} /></label>
        </div>
        {shown.map(p => <article className="work-line" key={p.id}>
          <a href={base + '#' + projectPath(p.id)} target="_blank" rel="noreferrer" className="work-main">
            <img src={coverUrl(p.cover)} alt="" loading="lazy" /><div><h3>{p.title}</h3><small>{p.category} / {p.tools.join(' · ')}</small></div>
          </a>
          <span className="locations">{[featured.includes(p) && '精选', slides.includes(p) && '轮播', p.skill && '关于我'].filter(Boolean).join(' / ')}</span>
          <button className="text-link" disabled={!drafts} onClick={() => open(drafts.find(d => d.original?.id === p.id) ?? newDraft(p))}>
            <FilePenLine size={16} />编辑</button>
        </article>)}
        {!shown.length && <p className="helper">没有匹配的作品。</p>}
      </section>
    </main>
  </>;
}

createRoot(document.getElementById('root')!).render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><Studio /></MemoryRouter>);
