import { ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { coverUrl, projectPath } from '../../data/projects';
import type { Project } from '../../types';

export default function ProjectCard({ project, priority, featured }: { project: Project; priority?: boolean; featured: boolean }) {
  const location = useLocation();
  const Heading = featured ? 'h3' : 'h2';
  return <Link to={projectPath(project.id)} state={{ background: location }}
    className={'project-card card-' + project.id} aria-label={project.title}>
    <div className="cover">
      <img loading={priority ? 'eager' : 'lazy'} decoding="async" src={coverUrl(project.cover)}
        width={960} height={540} alt={project.title + '效果图'} />
      <div className="tool-tag">{project.tools[0]}</div>
    </div>
    <div className="card-info">
      <Heading className="work-title">{project.title}<ArrowUpRight size={20} /></Heading>
      <p>{project.description}</p>
    </div>
  </Link>;
}
