import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft, ArrowRight, ArrowDown } from 'lucide-react';
import { featured, imageUrl, slides, projectPath } from '../../data/projects';
import { personalInfo as me } from '../../data/personal';
import { PlayReel } from '../Reel';
import NightSea from './NightSea';

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const total = slides.length + 1;
  const slide = slides[index - 1];
  const location = useLocation();
  function move(by: number) {
    setIndex(i => (i + by + total) % total);
  }

  return <section className={slide ? 'hero' : 'hero hero-cover'} data-project={slide?.id} aria-label="首页及精选作品">
    <NightSea active={!slide} />
    <div className="shell hero-content">
      <div className={slide ? 'sr-only' : 'hero-bio'}>
        <p className="eyebrow">Technical Artist Portfolio</p>
        <h1>{me.name}</h1>
        <p className="byline"><span>{me.realName}</span><i />{me.title}</p>
        {!slide && <div className="hero-actions">
          <PlayReel />
          <Link className="browse-link" to="/portfolio">浏览作品 <ArrowRight size={19} /></Link>
        </div>}
      </div>
      {slide && <div className="hero-study" key={slide.id}>
        <div className="hero-art">
          <img src={imageUrl(slide.hero!.image)} alt={slide.title} />
        </div>
        <div className="study-info">
          <p className="eyebrow">{slide.tools.join(' / ')}</p>
          <h2>{slide.title}</h2>
          <Link className="browse-link" to={projectPath(slide.id)} state={{ background: location }}>
            查看项目 <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>}
      {featured.length > 0 && <button className="scroll-down" aria-label="下滑查看精选作品" onClick={() => {
        const section = document.getElementById('featured');
        section?.focus({ preventScroll: true });
        section?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }}><ArrowDown size={21} /></button>}
      {slides.length > 0 && <div className="slide-controls">
        <button aria-label="上一幅作品" onClick={() => move(-1)}><ArrowLeft size={21} /></button>
        <span aria-live="polite" aria-atomic="true">
          <span className="sr-only">{slide?.title ?? '首页'}，</span>{String(index + 1).padStart(2, '0')}<i />{String(total).padStart(2, '0')}
        </span>
        <button aria-label="下一幅作品" onClick={() => move(1)}><ArrowRight size={21} /></button>
      </div>}
    </div>
  </section>;
}
