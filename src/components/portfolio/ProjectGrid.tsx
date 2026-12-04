import { useSearchParams } from 'react-router-dom';
import type { Project } from '../../types';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  const [params, setParams] = useSearchParams();
  const selected = projects.find(project => project.id === params.get('project'));

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            onClick={() => setParams({ project: project.id })}
          />
        ))}
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setParams({})} />
      )}
    </>
  );
}
