import { useLayoutEffect, useRef } from 'react';
import { HashRouter, Link, Route, Routes, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import type { Location } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import PortfolioPage from './pages/PortfolioPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ProjectModal from './components/portfolio/ProjectModal';
import { projects } from './data/projects';

const titles: Record<string, string> = {
  '/': '', '/portfolio': '作品集', '/about': '关于我', '/contact': '联系我',
};

function Site() {
  const navigate = useNavigate();
  const location = useLocation();
  const action = useNavigationType();
  const projectId = location.pathname === '/portfolio'
    ? new URLSearchParams(location.search).get('project') : null;
  const project = projects.find(p => p.id === projectId);
  // Keep the originating page mounted underneath a project, including its filter and scroll.
  const background: Location | undefined = project ? location.state?.background : undefined;
  const page = background ?? location;
  const positions = useRef(new Map<string, number>());
  const previous = useRef(page);
  const heading = project?.title ?? (projectId ? '未找到作品' : (titles[location.pathname] ?? '未找到页面'));

  useLayoutEffect(() => {
    document.title = (heading ? heading + ' · ' : '') + 'd-reaming · 技术美术作品集';
  }, [heading]);

  useLayoutEffect(() => {
    const from = previous.current;
    if (from.key !== page.key) {
      const filtering = action === 'REPLACE' && page.pathname === from.pathname && page.state?.filter;
      if (!filtering) {
        const y = action === 'POP' ? (positions.current.get(page.key) ?? 0) : 0;
        window.scrollTo(0, y);
        if (action !== 'POP') document.getElementById('main')?.focus({ preventScroll: true });
      }
    }
    previous.current = page;
    const remember = () => positions.current.set(page.key, window.scrollY);
    remember();
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, [page, action]);

  function closeProject() {
    if (background) navigate(-1);
    else navigate('/portfolio', { replace: true });
  }

  return (
    <>
      <a className="skip" href="#main" onClick={event => {
        event.preventDefault();
        document.getElementById('main')?.focus();
      }}>跳到主要内容</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        {(!project || background) && <Routes location={page}>
          <Route path="/" element={<HomePage />} />
          <Route path="/portfolio" element={<PortfolioPage missing={!!projectId && !project} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<section className="shell missing">
            <p className="eyebrow">404</p><h1>没有找到这个页面</h1>
            <Link className="button solid" to="/portfolio" replace>查看全部作品</Link>
          </section>} />
        </Routes>}
      </main>
      <Footer />
      {project && <ProjectModal key={project.id} project={project} direct={!background} onClose={closeProject} />}
    </>
  );
}

export default function App() {
  return <HashRouter><Site /></HashRouter>;
}
