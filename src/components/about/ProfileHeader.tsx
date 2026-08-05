import { useScrollReveal } from '../../hooks/useScrollReveal';
import { personalInfo } from '../../data/personal';
import { GraduationCap } from 'lucide-react';

export default function ProfileHeader() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`section-padding bg-ink text-paper transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="container max-w-3xl text-center">
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
          <GraduationCap size={40} className="text-ink" />
        </div>
        <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4 font-medium">
          About Me
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-paper mb-3">
          {personalInfo.name}
        </h1>
        <p className="text-paper-dark/70 text-lg mb-6">{personalInfo.title}</p>
        <div className="gold-line mx-auto mb-8" />
        <p className="text-paper-dark/80 text-lg leading-relaxed max-w-2xl mx-auto">
          {personalInfo.bio}
        </p>
      </div>
    </section>
  );
}
