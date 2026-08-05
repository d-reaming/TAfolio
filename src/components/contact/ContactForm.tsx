import { useState } from 'react';
import { Send } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ContactForm() {
  const { ref, isVisible } = useScrollReveal();
  const [sent, setSent] = useState(false);

  return (
    <section className="section-padding bg-paper" ref={ref}>
      <div className="container max-w-xl">
        <div
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="font-display text-2xl font-bold text-ink text-center mb-8">
            给我留言
          </h3>

          {sent ? (
            <div className="text-center py-12 bg-white border border-gold/20 rounded-lg">
              <div className="text-4xl mb-4 text-gold">&#10003;</div>
              <p className="text-ink font-medium">感谢你的留言！</p>
              <p className="text-ink-light/70 text-sm mt-1">我会尽快回复。</p>
            </div>
          ) : (
            <form
              className="bg-white border border-ink/5 rounded-lg p-6 md:p-8 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">姓名</label>
                <input
                  type="text"
                  required
                  className="w-full border border-ink/10 rounded px-4 py-2.5 text-ink placeholder:text-ink-light/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-colors"
                  placeholder="你的名字"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">邮箱</label>
                <input
                  type="email"
                  required
                  className="w-full border border-ink/10 rounded px-4 py-2.5 text-ink placeholder:text-ink-light/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">留言</label>
                <textarea
                  required
                  rows={4}
                  className="w-full border border-ink/10 rounded px-4 py-2.5 text-ink placeholder:text-ink-light/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-colors resize-none"
                  placeholder="写下你想说的话..."
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-ink font-medium px-6 py-3 rounded transition-all duration-300"
              >
                <Send size={16} />
                发送留言
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
