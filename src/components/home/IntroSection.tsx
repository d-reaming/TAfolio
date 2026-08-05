import { useScrollReveal } from '../../hooks/useScrollReveal';
import { personalInfo } from '../../data/personal';

export default function IntroSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="section-padding bg-paper" ref={ref}>
      <div className="container">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          {/* Left: Text */}
          <div
            className={`flex-1 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4 font-medium">
              About
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-6">
              用技术定义
              <br />
              <span className="text-gold">视觉的边界</span>
            </h2>
            <div className="gold-divider" />
            <p className="text-ink-light text-lg leading-relaxed max-w-lg">
              {personalInfo.bio}
            </p>
          </div>

          {/* Right: decorative element */}
          <div
            className={`flex-1 flex justify-center transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Decorative geometric shapes */}
              <div className="absolute top-0 left-0 w-full h-full border border-gold/20 rounded-lg rotate-3" />
              <div className="absolute top-0 left-0 w-full h-full border border-sage/15 rounded-lg -rotate-3" />
              <div className="absolute inset-4 bg-ink/3 rounded-lg flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-5xl font-display font-bold text-gold mb-2">SCUT</div>
                  <div className="text-sm text-ink-light/70 font-medium uppercase tracking-wide">Software Engineering</div>
                  <div className="w-8 h-px bg-gold/40 mx-auto my-3" />
                  <div className="text-5xl font-display font-bold text-sage mb-2">TA</div>
                  <div className="text-sm text-ink-light/70 font-medium uppercase tracking-wide">Technical Artist</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
