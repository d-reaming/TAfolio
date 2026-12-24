import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { personalInfo } from '../../data/personal';

const links = [['/', '首页'], ['/portfolio', '作品集'], ['/about', '关于我'], ['/contact', '联系我']];

export default function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => { setExpanded(false); }, [location.key]);
  useEffect(() => {
    if (!expanded) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setExpanded(false);
        trigger.current?.focus();
      }
    }
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setExpanded(false);
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [expanded]);

  return <header className="topbar" ref={header}>
    <div className="shell topbar-inner">
      <Link className="brand" to="/" aria-label={personalInfo.name + " 作品集首页"}>
        <img src={import.meta.env.BASE_URL + 'favicon.svg'} alt="" width={40} height={36} />
        <span>{personalInfo.name}</span>
      </Link>
      <div className="nav-actions">
        <a className="resume-nav" href={personalInfo.resume} download={personalInfo.download}>
          <Download size={16} />下载简历
        </a>
        <button className="icon-button menu-toggle" ref={trigger} aria-expanded={expanded}
          aria-controls="site-links" aria-label={expanded ? '收起导航' : '展开导航'} onClick={() => setExpanded(!expanded)}>
          {expanded ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="site-links" className={expanded ? 'open' : ''} aria-label="主要导航">
        {links.map(([to, label]) => <NavLink key={to} end to={to}
          onClick={() => setExpanded(false)}>{label}</NavLink>)}
      </nav>
    </div>
  </header>;
}
