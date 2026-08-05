import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const links = [
  { to: '/', label: '首页' },
  { to: '/portfolio', label: '作品集' },
  { to: '/about', label: '关于我' },
  { to: '/contact', label: '联系' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) =>
    location.pathname === path
      ? 'text-gold'
      : 'text-ink-light hover:text-gold';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-paper/80 backdrop-blur-md border-b border-ink/5">
      <div className="container flex items-center justify-between h-16">
        <Link
          to="/"
          className="font-display text-xl font-semibold tracking-wide text-ink hover:text-gold transition-colors"
        >
          TAfolio
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`${isActive(link.to)} text-sm font-medium tracking-wider uppercase transition-colors`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-ink-light"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-ink/5 bg-paper animate-fade-in">
          <div className="container flex flex-col gap-4 py-6">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`${isActive(link.to)} text-base font-medium transition-colors`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
