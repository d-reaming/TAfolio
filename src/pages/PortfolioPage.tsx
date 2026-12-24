import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categories, imageUrl, projects } from '../data/projects';
import { videoLink } from '../data/personal';
import FilterBar from '../components/portfolio/FilterBar';
import ProjectGrid from '../components/portfolio/ProjectGrid';
import { PlayReel } from '../components/Reel';

export default function PortfolioPage({ missing }: { missing: boolean }) {
  const [search, setSearch] = useSearchParams();
  const requested = search.get('category');
  const category = categories.find(c => c === requested) ?? '全部';
  const shown = projects.filter(p => category === '全部' || p.category === category);

  return <div className="shell portfolio-page">
    {missing && <p className="notice" role="status">未找到这个项目。<Link to="/portfolio" replace>查看全部作品</Link></p>}
    <section className="reel-poster">
      <img src={imageUrl('lightning')} alt="" />
      <div>
        <p className="eyebrow">Showreel</p>
        <h2>作品集锦</h2>
        <div className="hero-actions">
          <PlayReel />
          <a className="external" href={videoLink()} target="_blank" rel="noreferrer">B 站原页 <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
    <section className="collection">
      <div className="section-heading">
        <div className="collection-title">
          <h1>作品集</h1>
          <small aria-live="polite" aria-atomic="true">{String(shown.length).padStart(2, '0')} 项</small>
        </div>
        <FilterBar active={category} onChange={value => {
          if (value !== category) setSearch(value === '全部' ? {} : { category: value }, { replace: true, state: { filter: true } });
        }} />
      </div>
      <ProjectGrid projects={shown} />
    </section>
  </div>;
}
