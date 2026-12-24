import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { imageUrl, slides, projectPath } from '../../data/projects';
import { personalInfo as me } from '../../data/personal';
import { PlayReel } from '../Reel';

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const location = useLocation();
  function move(by: number) {
    setIndex(current => (current + by + slides.length) % slides.length);
  }

  return <section className={'hero hero-' + slide.id} aria-label="作品精选轮播">
    <div className="hero-art" key={slide.id}>
      <img width={1280} height={720} src={imageUrl(slide.hero!.image)} alt={slide.title + ' · ' + (slide.shots.find(shot => shot.image === slide.hero!.image)?.title ?? '实机画面')} />
    </div>
    <div className="shell hero-content">
      <div className="hero-bio">
        <p className="eyebrow">Technical Artist</p>
        <h1>{me.name}</h1>
        <p className="role">{me.title}实习<span> / </span>实时渲染与角色材质</p>
        <p className="school">{me.school} <i /> {me.major} <i /> 2028 届</p>
        <div className="hero-actions">
          <PlayReel />
          <Link className="button outline" to="/portfolio">浏览作品 <ArrowRight size={17} /></Link>
        </div>
      </div>
      <div className="slide-controls">
        <div className="slide-label" aria-live="polite" aria-atomic="true">
          <span className="counter">0{index + 1} <span>/ 0{slides.length}</span></span>
          <Link to={projectPath(slide.id)} state={{ background: location }}>
            {slide.title}<ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="arrows">
          <button className="icon-button" aria-label="上一幅作品" onClick={() => move(-1)}><ChevronLeft size={19} /></button>
          <button className="icon-button" aria-label="下一幅作品" onClick={() => move(1)}><ChevronRight size={19} /></button>
        </div>
      </div>
    </div>
  </section>;
}
