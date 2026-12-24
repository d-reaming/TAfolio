import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { createWater } from '../../art/water';

const base = import.meta.env.BASE_URL + 'images/cover/';

export default function NightSea({ active }: { active: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [moving, setMoving] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [available, setAvailable] = useState(true);
  const elapsed = useRef(0);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setMoving(!preference.matches);
    preference.addEventListener('change', change);
    return () => preference.removeEventListener('change', change);
  }, []);

  useEffect(() => {
    const surface = canvas.current;
    if (!surface || !active || !moving || !available) return;
    const renderer = createWater(surface);
    if (!renderer) {
      setAvailable(false);
      return;
    }
    let frame = 0;
    let visible = false;
    let last = 0;
    function tick(now: number) {
      if (now - last >= 1000 / 25) {
        elapsed.current += Math.min(now - last, 55) * .00065;
        last = now;
        renderer!.draw(elapsed.current);
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !document.querySelector('dialog[open]')) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const header = document.querySelector('.topbar');
    let intersection: IntersectionObserver;
    let inset = -1;
    const resize = new ResizeObserver(() => {
      // A sticky header can completely cover the canvas while it still intersects the viewport.
      const top = header?.clientHeight ?? 0;
      if (top !== inset) {
        inset = top;
        intersection?.disconnect();
        intersection = new IntersectionObserver(([entry]) => {
          visible = entry.intersectionRatio >= .02;
          sync();
        }, { rootMargin: '-' + top + 'px 0px 0px', threshold: .02 });
        intersection.observe(surface);
      }
      renderer.resize(elapsed.current);
    });
    const dialogs = new MutationObserver(sync);
    const lost = () => setAvailable(false);
    renderer.resize(elapsed.current);
    surface.style.opacity = '1';
    if (header) resize.observe(header);
    resize.observe(surface);
    dialogs.observe(document.body, { childList: true });
    document.addEventListener('visibilitychange', sync);
    surface.addEventListener('webglcontextlost', lost);
    return () => {
      cancelAnimationFrame(frame);
      intersection?.disconnect();
      resize.disconnect();
      dialogs.disconnect();
      document.removeEventListener('visibilitychange', sync);
      surface.removeEventListener('webglcontextlost', lost);
      renderer.dispose();
    };
  }, [active, moving, available]);

  return <>
    <div className="night-sea" aria-hidden="true" hidden={!active}>
      <picture>
        <source media="(max-width: 740px)" srcSet={base + 'dusk-mobile.webp'} />
        <img src={base + 'dusk.webp'} alt="" width="2048" height="976" />
      </picture>
      {available && <canvas ref={canvas} />}
      <div className="firmament">
        <svg viewBox="0 0 1000 500" preserveAspectRatio="none">
          <defs>
            <linearGradient id="orbit" x2="1" y2="0">
              <stop offset="0" stopColor="#f1ce8d" stopOpacity="0" />
              <stop offset=".27" stopColor="#f1ce8d" stopOpacity=".48" />
              <stop offset=".5" stopColor="#f1ce8d" stopOpacity=".19" />
              <stop offset=".73" stopColor="#f1ce8d" stopOpacity=".48" />
              <stop offset="1" stopColor="#f1ce8d" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g stroke="url(#orbit)" fill="none" strokeWidth=".55">
            <path d="M126 336Q500 -197 874 336" />
            <path d="M161 286Q500 -146 839 286" strokeDasharray="1 4" />
          </g>
        </svg>
        <i className="north-star" /><i className="west-star" /><i className="east-star" />
      </div>
    </div>
    {active && available && <button type="button" className="motion-control" onClick={() => setMoving(!moving)}
      aria-label={moving ? '暂停水面动画' : '开启水面动画'} title={moving ? '暂停水面动画' : '开启水面动画'}>
      {moving ? <Pause size={15} /> : <Play size={15} />}
    </button>}
  </>;
}
