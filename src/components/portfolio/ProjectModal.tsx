import { useEffect } from 'react';
import { X, Link2, CheckCircle2 } from 'lucide-react';
import type { Project } from '../../types';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-white rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-ink/5 text-ink-light hover:text-ink transition-colors z-10"
        >
          <X size={20} />
        </button>

        {/* Screenshot gallery or placeholder */}
        {project.images.length > 0 ? (
          <div className="flex gap-3 p-6 pb-0 overflow-x-auto">
            {project.images.map((img, i) => (
              <a key={img} href={img} target="_blank" rel="noopener noreferrer"
                aria-label={`打开原图：${project.title} 截图 ${i + 1}`}
                className="flex-shrink-0 cursor-zoom-in rounded-lg">
                <img src={img} alt={`${project.title} 截图 ${i + 1}`}
                  className="h-48 w-auto max-w-none rounded-lg shadow-md" />
              </a>
            ))}
          </div>
        ) : project.thumbnail ? (
          <div className="h-56 overflow-hidden rounded-t-xl">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="h-56 bg-gradient-to-br from-ink via-ink-light to-ink-lighter flex items-center justify-center rounded-t-xl">
            <div className="text-8xl font-display font-bold text-gold/20 select-none">
              {project.title.charAt(0)}
            </div>
          </div>
        )}

        <div className="p-6 md:p-8">
          {/* Header */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs text-gold bg-gold/5 px-3 py-1 rounded-full font-medium">
              {project.semester}
            </span>
            <span className="text-xs text-sage bg-sage/5 px-3 py-1 rounded-full font-medium">
              {project.category}
            </span>
          </div>

          <h2 className="font-display text-2xl font-bold text-ink mb-1">
            {project.title}
          </h2>
          <p className="text-sm text-ink-light/60 mb-6">{project.course}</p>

          <div className="gold-line mb-6" />

          {/* Description */}
          <p className="text-ink-light leading-relaxed mb-8">
            {project.detailedDescription}
          </p>

          {project.videoUrl && (
            <iframe src={project.videoUrl} title={project.title} allowFullScreen
              className="aspect-video w-full mb-6 rounded-lg" />
          )}

          {/* Outcomes */}
          {project.outcomes.length > 0 && (
            <div className="mb-8">
              <h4 className="font-display text-lg font-semibold text-ink mb-4">
                成果与亮点
              </h4>
              <ul className="space-y-2">
                {project.outcomes.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-ink-light">
                    <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-sage" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Links */}
          {project.links && project.links.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-4 border-t border-ink/5">
              {project.links.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-gold hover:text-gold-dark font-medium transition-colors"
                >
                  <Link2 size={14} />
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
