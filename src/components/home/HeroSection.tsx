import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { personalInfo } from '../../data/personal';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #c9a96e 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink/40" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-[15%] w-20 h-20 border border-gold/20 rounded-full animate-float" />
      <div
        className="absolute bottom-32 left-[10%] w-16 h-16 border border-gold/10 rounded-full animate-float"
        style={{ animationDelay: '2s' }}
      />

      <div className="container relative z-10 text-center">
        <div className="animate-slide-up">
          <p className="text-gold text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-6">
            Technical Artist Portfolio
          </p>
        </div>

        <div
          className="animate-slide-up mb-6"
          style={{ animationDelay: '0.15s', animationFillMode: 'backwards' }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-paper leading-tight">
            {personalInfo.name}
          </h1>
        </div>

        <div
          className="animate-slide-up mb-10"
          style={{ animationDelay: '0.3s', animationFillMode: 'backwards' }}
        >
          <div className="gold-line mx-auto mb-4" />
          <p className="text-paper-dark/80 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            {personalInfo.title}
          </p>
        </div>

        <div
          className="animate-slide-up flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: '0.45s', animationFillMode: 'backwards' }}
        >
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-ink font-medium px-8 py-3 rounded transition-all duration-300"
          >
            查看作品集
            <ArrowRight size={18} />
          </Link>
          <a
            download href={import.meta.env.BASE_URL + "resume.pdf"}
            className="inline-flex items-center gap-2 border border-paper-dark/30 hover:border-gold text-paper-dark hover:text-gold font-medium px-8 py-3 rounded transition-all duration-300"
          >
            下载简历 PDF
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={28} className="text-paper-dark/40" />
      </div>
    </section>
  );
}
