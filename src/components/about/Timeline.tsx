import { useScrollReveal } from '../../hooks/useScrollReveal';
import { personalInfo } from '../../data/personal';
import { Briefcase } from 'lucide-react';

export default function Timeline() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="section-padding bg-paper" ref={ref}>
      <div className="container max-w-3xl">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-3 font-medium">
            Experience
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">项目经历</h2>
          <div className="gold-line mx-auto mt-6" />
        </div>

        {/* Timeline */}
        {personalInfo.experiences.length > 0 ? (
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-ink/10 md:-translate-x-px" />
            {personalInfo.experiences.map((exp, i) => {
            const isLeft = i % 2 === 0;

            return (
              <div
                key={i}
                className={`relative flex flex-col md:flex-row items-start mb-12 last:mb-0 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-gold border-2 border-paper -translate-x-1/2 z-10 mt-1.5" />

                {/* Content card */}
                <div
                  className={`ml-10 md:ml-0 md:w-[calc(50%-1.5rem)] ${
                    isLeft ? 'md:pr-8 md:text-right' : 'md:ml-[calc(50%+1.5rem)] md:pl-8'
                  }`}
                >
                  <div className="bg-white border border-ink/5 rounded-lg p-6 hover:border-gold/20 hover:shadow-md transition-all duration-300">
                    <div className="flex items-center gap-2 mb-2 md:justify-start">
                      <span
                        className={`inline-flex items-center gap-2 ${
                          isLeft ? 'md:flex-row-reverse' : ''
                        }`}
                      >
                        <Briefcase size={14} className="text-gold flex-shrink-0" />
                        <span className="text-xs text-sage font-medium">{exp.period}</span>
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-ink mb-1">{exp.role}</h3>
                    <p className="text-sm text-ink-light/60 mb-3">{exp.course}</p>
                    <p className="text-sm text-ink-light/80 leading-relaxed mb-3">
                      {exp.description}
                    </p>
                    <ul className={`space-y-1 ${isLeft ? 'md:text-right' : ''}`}>
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="text-xs text-gold/80 flex items-center gap-1.5">
                          {isLeft ? (
                            <>
                              {h}
                              <span className="w-1 h-1 rounded-full bg-gold/40 flex-shrink-0" />
                            </>
                          ) : (
                            <>
                              <span className="w-1 h-1 rounded-full bg-gold/40 flex-shrink-0" />
                              {h}
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        ) : (
          <p className="text-center text-ink-light/50 text-sm">暂无实习经历，期待未来加入优秀团队。</p>
        )}

        {/* Education */}
        <div
          className={`mt-20 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="font-display text-2xl font-bold text-ink text-center mb-8">
            教育背景
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {personalInfo.education.map((edu, i) => (
              <div
                key={i}
                className="bg-white border border-ink/5 rounded-lg p-5 text-center hover:border-gold/20 transition-colors"
              >
                <p className="text-xs text-gold uppercase tracking-wider mb-1">{edu.period}</p>
                <p className="font-display text-lg font-semibold text-ink">{edu.degree}</p>
                <p className="text-sm text-ink-light/70">{edu.major}</p>
                <p className="text-sm text-ink-light/50">{edu.school}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
