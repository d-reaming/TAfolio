import { useState, useMemo } from 'react';
import { Play } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { projects } from '../data/projects';
import { personalInfo } from '../data/personal';
import FilterBar from '../components/portfolio/FilterBar';
import ProjectGrid from '../components/portfolio/ProjectGrid';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('全部');
  const { ref, isVisible } = useScrollReveal();

  const categories = useMemo(() => {
    const cats = [...new Set(projects.map((p) => p.category))];
    return cats;
  }, []);

  const filtered =
    activeCategory === '全部'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-24" ref={ref}>
      {/* Showreel */}
      {personalInfo.showreelUrl && (
        <section className="pb-16 bg-paper">
          <div className="container max-w-4xl">
            <div
              className={`text-center mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="inline-flex items-center gap-2 text-gold text-sm tracking-[0.2em] uppercase mb-3 font-medium">
                <Play size={14} />
                Showreel
              </div>
              <h2 className="font-display text-3xl font-bold text-ink">作品集锦</h2>
              <div className="gold-line mx-auto mt-5" />
            </div>
            <div
              className={`relative w-full aspect-video bg-ink rounded-xl overflow-hidden shadow-lg transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <iframe
                src={personalInfo.showreelUrl}
                className="absolute inset-0 w-full h-full"
                allowFullScreen
                allow="autoplay; encrypted-media"
                title="Showreel"
              />
            </div>
          </div>
        </section>
      )}

      <section className="section-padding bg-paper">
        <div className="container">
          <div
            className={`text-center mb-12 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-3 font-medium">
              Portfolio
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-ink">
              作品集
            </h1>
            <div className="gold-line mx-auto mt-6" />
            <p className="text-ink-light/70 mt-4 max-w-lg mx-auto text-sm">
              Shader开发 · 程序化生成 · VFX特效 · DCC工具链 —— 技术美术作品集。
            </p>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <FilterBar
              categories={categories}
              active={activeCategory}
              onChange={setActiveCategory}
            />
          </div>

          <ProjectGrid projects={filtered} />
        </div>
      </section>
    </div>
  );
}
