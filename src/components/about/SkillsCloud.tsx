import { useScrollReveal } from '../../hooks/useScrollReveal';
import { personalInfo } from '../../data/personal';

const CATEGORY_COLORS: Record<string, string> = {
  核心: 'bg-gold/10 text-gold border-gold/20',
  引擎: 'bg-amber-100/60 text-amber-700 border-amber-200',
  DCC: 'bg-sage/10 text-sage border-sage/20',
  编程: 'bg-indigo-100/60 text-indigo-700 border-indigo-200',
};

const SIZE_CLASSES = {
  5: 'text-base px-4 py-2',
  4: 'text-sm px-3 py-1.5',
  3: 'text-xs px-3 py-1',
};

export default function SkillsCloud() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="section-padding bg-paper" ref={ref}>
      <div className="container max-w-3xl">
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-3 font-medium">
            Skills
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">技能图谱</h2>
          <div className="gold-line mx-auto mt-6" />
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {personalInfo.skills.map((skill, i) => {
            const colorClass = CATEGORY_COLORS[skill.category] ?? 'bg-ink/5 text-ink-light border-ink/10';
            const sizeClass = SIZE_CLASSES[skill.level as keyof typeof SIZE_CLASSES] ?? SIZE_CLASSES[3];

            return (
              <span
                key={skill.name}
                className={`${sizeClass} ${colorClass} border rounded-full font-medium transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {skill.name}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
