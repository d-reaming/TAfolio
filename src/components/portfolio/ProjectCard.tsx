import type { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
  index: number;
  onClick: () => void;
}

export default function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  return (
    <div
      className="group cursor-pointer animate-slide-up"
      style={{
        animationDelay: `${index * 80}ms`,
        animationFillMode: 'backwards',
      }}
      onClick={onClick}
    >
      <div className="bg-white border border-ink/5 rounded-lg overflow-hidden hover:border-gold/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
        {/* Thumbnail area */}
        {project.thumbnail ? (
          <div className="h-48 overflow-hidden">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="h-48 bg-gradient-to-br from-ink/5 via-ink/3 to-paper flex items-center justify-center">
            <div className="text-6xl font-display font-bold text-gold/20 select-none">
              {project.title.charAt(0)}
            </div>
          </div>
        )}

        <div className="p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-gold bg-gold/5 px-2 py-0.5 rounded-full font-medium">
              {project.semester}
            </span>
            <span className="text-xs text-sage bg-sage/5 px-2 py-0.5 rounded-full font-medium">
              {project.category}
            </span>
          </div>
          <h3 className="font-display text-lg font-semibold text-ink mb-1 group-hover:text-gold transition-colors">
            {project.title}
          </h3>
          <p className="text-xs text-ink-light/50 mb-2">{project.course}</p>
          <p className="text-sm text-ink-light/70 leading-relaxed line-clamp-2">
            {project.description}
          </p>
          <div className="mt-3 pt-3 border-t border-ink/5">
            <span className="text-xs text-gold font-medium group-hover:underline">
              查看详情 &rarr;
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
