import { useState } from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { personalInfo } from '../../data/personal';

export default function ContactInfo() {
  const { ref, isVisible } = useScrollReveal();
  const { contact } = personalInfo;

  const [copyStatus, setCopyStatus] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus('邮箱已复制');
    } catch {
      setCopyStatus('请选中上方邮箱地址手动复制');
    }
  }

  const items = [
    {
      icon: <Mail size={20} />,
      label: '发邮件',
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: <Github size={20} />,
      label: 'GitHub',
      value: contact.github.replace('https://', ''),
      href: contact.github,
    },
  ];

  return (
    <section className="section-padding bg-paper" ref={ref}>
      <div className="container max-w-5xl">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-3 font-medium">
            Get in Touch
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">联系方式</h2>
          <div className="gold-line mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={`block bg-white border border-ink/5 rounded-lg p-6 hover:border-gold/30 hover:shadow-md hover:-translate-y-1 transition-all duration-300 ${
                isVisible ? 'animate-slide-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'backwards' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-ink/5 rounded-lg flex items-center justify-center text-ink-light group-hover:text-gold transition-colors">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-ink-light/50 uppercase tracking-wider">{item.label}</p>
                  <p className="text-ink font-medium">{item.value}</p>
                </div>
              </div>
            </a>
          ))}

          {contact.linkedin && (
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`block bg-white border border-ink/5 rounded-lg p-6 hover:border-gold/30 hover:shadow-md hover:-translate-y-1 transition-all duration-300 ${
                isVisible ? 'animate-slide-up' : 'opacity-0'
              }`}
              style={{ animationDelay: '200ms', animationFillMode: 'backwards' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-ink/5 rounded-lg flex items-center justify-center text-ink-light">
                  <Linkedin size={20} />
                </div>
                <div>
                  <p className="text-xs text-ink-light/50 uppercase tracking-wider">LinkedIn</p>
                  <p className="text-ink font-medium">
                    {contact.linkedin.replace('https://', '')}
                  </p>
                </div>
              </div>
            </a>
          )}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button type="button" onClick={copyEmail} className="rounded border border-ink/20 bg-white px-4 py-2 text-sm hover:border-gold">复制邮箱</button>
          <span role="status" className="text-sm text-ink-light">{copyStatus}</span>
        </div>
      </div>
    </section>
  );
}
