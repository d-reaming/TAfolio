import { ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { coverUrl, imageUrl, projectPath } from '../../data/projects';
import type { Project } from '../../types';

interface Props { project: Project; index: number; featured: boolean }

export default function ProjectCard({ project, index, featured }: Props) {
  const location = useLocation();
  const Heading = featured ? 'h3' : 'h2';
  return <Link to={projectPath(project.id)} state={{ background: location }}
    className={'project-card card-' + project.id} aria-label={project.title}>
    <div className="cover">
      <img loading={index < 2 ? 'eager' : 'lazy'} decoding="async" src={coverUrl(project.cover)}
        srcSet={featured && index < 2 ? coverUrl(project.cover) + ' 800w, ' + imageUrl(project.cover) + ' 1280w' : undefined}
        sizes="(max-width: 640px) 89vw, (max-width: 1320px) 43vw, 590px"
        width={960} height={540} alt={project.title + '效果图'} />
    </div>
    <div className="card-info">
      <div className="work-meta">
        <span className="folio-index">{String(index + 1).padStart(2, '0')}</span>
        <span>{project.tools.slice(0, 2).join('  /  ')}</span>
      </div>
      <Heading className="work-title">{project.title}<ArrowUpRight size={20} /></Heading>
      <p>{project.description}</p>
    </div>
  </Link>;
}
