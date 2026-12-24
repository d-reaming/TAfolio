import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { featured } from '../../data/projects';
import ProjectGrid from '../portfolio/ProjectGrid';

export default function FeaturedWorks() {
  return <section className="shell featured">
    <div className="section-heading">
      <h2>精选作品 <span lang="en">Selected Works</span></h2>
      <Link to="/portfolio" className="text-link">查看全部作品 <ArrowUpRight size={18} /></Link>
    </div>
    <ProjectGrid projects={featured} featured />
  </section>;
}
