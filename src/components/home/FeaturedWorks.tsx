import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { featured } from '../../data/projects';
import ProjectGrid from '../portfolio/ProjectGrid';

export default function FeaturedWorks() {
  if (!featured.length) return null;
  return <section id="featured" tabIndex={-1} className="shell featured">
    <div className="section-heading">
      <p className="eyebrow">Selected Works</p>
      <h2>精选作品</h2>
    </div>
    <ProjectGrid projects={featured} featured />
    <div className="more-works">
      <Link to="/portfolio" className="rule-link">查看全部作品 <ArrowUpRight size={17} /></Link>
    </div>
  </section>;
}
