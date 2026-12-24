import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo as me } from '../../data/personal';

export default function Footer() {
  return <footer className="footer">
    <div className="shell footer-inner">
      <div className="signature">
        <Link to="/">{me.name}</Link>
        <small>© {new Date().getFullYear()}&emsp;{me.realName}</small>
      </div>
      <div className="footer-links">
        <a href={'mailto:' + me.email}>{me.email}<ArrowUpRight size={15} /></a>
        <a href={me.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
        <button type="button" className="to-top" onClick={() => {
          window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
          document.getElementById('main')?.focus({ preventScroll: true });
        }} aria-label="回到顶部"><ArrowUp size={19} /></button>
      </div>
    </div>
  </footer>;
}
