import { useState } from 'react';
import { ArrowLeft, Check, Eye, Image as Picture, Save, X } from 'lucide-react';
import ProjectCard from '../src/components/portfolio/ProjectCard';
import ProjectModal from '../src/components/portfolio/ProjectModal';
import Dialog from '../src/components/Dialog';
import { maxFeatured, maxSlides } from '../scripts/rules.mjs';
import { asProject, base, check, position, prepareImage, request, type Draft } from './model';
import { useDraft } from './useDraft';
import { Basics, Breakdown, DisplayFields, VideoFields } from './Fields';
import ImageFields from './Images';

function place(number: number, limit: number) {
  if (number > limit) return '候选第 ' + number + ' 位，当前不展示';
  return number ? '第 ' + number + ' 位' : '不展示';
}

export default function Editor({ initial }: { initial: Draft }) {
  const { form, change, save, status, problem, dirty } = useDraft(initial);
  const [panel, setPanel] = useState<'preview' | 'confirm' | 'issues'>();
  const [activity, setActivity] = useState('');
  const [error, setError] = useState('');
  const current = asProject(form);
  const issues = check(current, initial.original);
  const layout = position(current);
  const action = initial.original ? '更新作品' : '加入作品集';
  const busy = !!activity;

  async function run(label: string, operation: () => Promise<void>) {
    if (busy) return;
    setActivity(label);
    setError('');
    try { await operation(); }
    catch (e) { setPanel(undefined); setError(e.message); }
    finally { setActivity(''); }
  }
  const process = (task: () => Promise<void>) => run('正在处理图片…', task);
  const saveDraft = () => run('正在保存…', async () => { await save(true); });
  function back() {
    if (problem) {
      if (window.confirm('有改动未能保存。放弃本窗口的改动并返回列表？')) {
        // If navigation is cancelled, keep the unsaved form available.
        window.location.replace(base + 'studio/');
      }
      return;
    }
    run('正在保存…', async () => {
      if (dirty()) await save();
      window.location.replace(base + 'studio/');
    });
  }
  function review(preview = false) {
    setPanel(issues.length ? 'issues' : preview ? 'preview' : 'confirm');
  }
  function commit() {
    run('正在写入…', async () => {
      const { key, revision } = await save(true);
      const result = await request<{ id: string }>('commit', { key, revision, project: current });
      window.location.replace(base + 'studio/?saved=' + encodeURIComponent(result.id));
    });
  }

  const fields = { form, change };
  const close = () => setPanel(undefined);
  return <>
    <header className="desk-top">
      <div className="desk-shell">
        <button className="desk-back" onClick={back} disabled={busy}><ArrowLeft size={17} />作品管理</button>
        <span className="save-state" role="status">{activity || status}</span>
        <button className="studio-button" onClick={saveDraft} disabled={busy}><Save size={16} />保存草稿</button>
        <button className="studio-button dark" onClick={() => review()} disabled={busy}><Check size={17} />{action}</button>
      </div>
      {(error || problem) && <div className="warning" role="alert">{error || problem}</div>}
    </header>
    <main className="desk-shell editor">
      <div className="form-column">
        <p className="eyebrow">Portfolio studio</p>
        <h1>{initial.original ? '编辑作品' : '新增作品'}</h1>
        <fieldset disabled={busy} onKeyDown={e => {
          if (e.key.toLowerCase() === 's' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); saveDraft(); }
        }}>
          <Basics {...fields} existing={!!initial.original} />
          <ImageFields {...fields} process={process} busy={busy} />
          <Breakdown {...fields} />
          <VideoFields {...fields} />
          <DisplayFields {...fields} uploadHero={files => process(async () => change({
            hero: { ...form.hero, image: (await prepareImage(files[0])).image },
          }))} />
        </fieldset>
        <div className="bottom-bar">
          <button className="studio-button" onClick={() => review(true)} disabled={busy}><Eye size={17} />预览详情</button>
          <button className="studio-button dark" onClick={() => review()} disabled={busy}><Check size={17} />{action}</button>
        </div>
      </div>
      <aside className="proof">
        <div className="proof-heading"><h2>卡片预览</h2><span>{form.category}</span></div>
        {current.cover
          ? <div onClickCapture={e => { e.preventDefault(); if (!busy) review(true); }}>
            <ProjectCard project={{ ...current, title: current.title || '作品名称' }} index={layout.index} featured={false} />
          </div>
          : <div className="proof-placeholder">
            <div className="blank-cover"><Picture size={32} />添加图片后显示封面</div>
            <h3>{current.title || '作品名称'}</h3>
            <p>{current.description || '卡片简介'}</p>
          </div>}
        <div className="proof-foot">
          <button className="studio-button full" onClick={() => review(true)} disabled={busy}><Eye size={16} />预览项目详情</button>
          <dl className="placement">
            <div><dt>作品页</dt><dd>第 {layout.index + 1} 位</dd></div>
            <div><dt>首页精选</dt><dd>{place(layout.featured, maxFeatured)}</dd></div>
            <div><dt>首页轮播</dt><dd>{place(layout.slide, maxSlides)}</dd></div>
          </dl>
          <p className="helper">修改自动存为本地草稿。加入作品集后，需另行部署才会上线。</p>
        </div>
      </aside>
    </main>
    {panel === 'preview' && <ProjectModal project={current} direct={false} onClose={close} preview />}
    {panel === 'issues' && <Dialog className="studio-dialog" label="请补全作品信息" onClose={close}>
      <div className="dialog-head"><h2>请补全作品信息</h2>
        <button className="icon-button" aria-label="关闭提示" onClick={close} data-initial><X size={18} /></button></div>
      <div className="dialog-scroll">
        <ul>{issues.map((item, i) => <li key={i}>{item}</li>)}</ul>
        <button className="studio-button dark" onClick={close}>继续编辑</button>
      </div>
    </Dialog>}
    {panel === 'confirm' && <Dialog className="studio-dialog" label="确认保存到本地" onClose={() => { if (!busy) close(); }}>
      <div className="dialog-head"><h2>确认保存到本地</h2>
        <button className="icon-button" aria-label="返回编辑" disabled={busy} onClick={close} data-initial><X size={18} /></button></div>
      <div className="dialog-scroll">
        <h3>{current.title}</h3>
        <p>{current.shots.length} 张作品图 · {current.notes.length} 条技术拆解 · {current.chapters?.length || 0} 个视频片段</p>
        <p>{initial.original ? '保留旧版资料和分享地址，更新本地作品。' : '作品将保存到 works/' + current.id + '/。'}网站暂时不变。</p>
        <div className="bottom-bar">
          <button className="studio-button" disabled={busy} onClick={() => review(true)}>预览详情</button>
          <button className="studio-button dark" disabled={busy} onClick={commit}>{activity || '确认' + action}</button>
        </div>
      </div>
    </Dialog>}
  </>;
}
