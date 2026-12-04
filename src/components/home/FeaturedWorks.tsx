import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { projects } from '../../data/projects';

const featuredIds = ['estuary', 'ashley-material', 'ashley-strafe', 'lava-study', 'tissue-eyes'];
const featured = projects.filter((p) => featuredIds.includes(p.id));

export default function FeaturedWorks() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="section-padding bg-paper" ref={ref}>
      <div className="container">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4 font-medium">
            Featured
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
            精选作品
          </h2>
          <div className="gold-line mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project, i) => (
            <Link
              key={project.id}
              to={`/portfolio?project=${project.id}`}
              className={`group block transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="bg-white border border-ink/5 rounded-lg p-6 h-full hover:border-gold/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-video mb-4 bg-ink/5 rounded-lg overflow-hidden flex items-center justify-center">
                  {project.thumbnail ? (
                    <img src={project.thumbnail} alt="" loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-gold font-display text-2xl">Strafe</span>
                  )}
                </div>
                <p className="text-xs text-gold uppercase tracking-wider mb-2">{project.course}</p>
                <h3 className="font-display text-lg font-semibold text-ink mb-2 group-hover:text-gold transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-ink-light/70 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div
          className={`text-center mt-12 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-dark font-medium transition-colors group"
          >
            查看全部作品
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
