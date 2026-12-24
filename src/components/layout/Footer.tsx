import { ArrowUp, Github, Mail } from 'lucide-react';
import { personalInfo as me } from '../../data/personal';

export default function Footer() {
  return <footer className="footer">
    <div className="shell footer-inner">
      <span>© {new Date().getFullYear()} {me.name} <span className="footer-en"> / Technical Artist</span></span>
      <div className="footer-links">
        <a href={'mailto:' + me.email}><Mail size={16} />{me.email}</a>
        <a href={me.github} target="_blank" rel="noreferrer"><Github size={16} />GitHub</a>
        <button type="button" className="icon-button" onClick={() => {
          window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
          document.getElementById('main')?.focus({ preventScroll: true });
        }} aria-label="回到顶部"><ArrowUp size={17} /></button>
      </div>
    </div>
  </footer>;
}
