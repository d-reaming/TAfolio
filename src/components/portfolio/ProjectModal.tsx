import { ArrowUpRight, LayoutGrid, X } from 'lucide-react';
import { shareUrl } from '../../data/projects';
import type { Project } from '../../types';
import Dialog from '../Dialog';
import CopyButton from '../CopyButton';
import { PlayReel } from '../Reel';
import DirectionDemo from './DirectionDemo';
import Gallery from './Gallery';

interface Props {
  project: Project;
  direct: boolean;
  preview?: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, direct, onClose, preview }: Props) {
  return <Dialog className="project-dialog" label={project.title} onClose={onClose}>
    <div className="dialog-head">
      <h2>{project.title}</h2>
      {!preview && <CopyButton value={shareUrl(project.id)} />}
      <button className="icon-button close" data-initial onClick={onClose} aria-label="关闭项目详情"><X size={21} /></button>
    </div>
    <div className="dialog-scroll">
      <div className="project-body">
        <div className="project-visual">
          <Gallery shots={project.shots} />
          {project.demo === 'strafe' && <DirectionDemo />}
        </div>
        <div className="project-text">
          <p className="tools">{project.tools.join('  /  ')}</p>
          <p className="project-role">{project.role}</p>
          {project.chapters && <div className="watch">
            <h3>观看片段</h3>
            <PlayReel chapters={project.chapters} video={project.video} />
          </div>}
          <section className="details">
            <h3>技术拆解</h3>
            {project.notes.map(([title, body]) => <div key={title}>
              <h4>{title}</h4><p>{body}</p>
            </div>)}
          </section>
          <div className="credit">
            <h3>制作说明</h3><p>{project.credit}</p>
            {project.source && <a className="text-link" href={project.source.url} target="_blank" rel="noreferrer">
              {project.source.label} <ArrowUpRight size={15} />
            </a>}
          </div>
          <button className="text-link" onClick={onClose}>
            <LayoutGrid size={16} />{preview ? '返回编辑' : direct ? '查看全部作品' : '返回原页面'}
          </button>
        </div>
      </div>
    </div>
  </Dialog>;
}
