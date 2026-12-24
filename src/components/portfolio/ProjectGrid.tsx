import ProjectCard from './ProjectCard';
import type { Project } from '../../types';

export default function ProjectGrid({ projects, featured = false }: { projects: Project[]; featured?: boolean }) {
  return <div className={'work-grid' + (featured ? ' highlights' : '')}>
    {projects.map((project, index) =>
      <ProjectCard key={project.id} project={project} priority={index < 2} featured={featured} />
    )}
  </div>;
}
