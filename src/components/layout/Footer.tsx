import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../../data/personal';

export default function Footer() {
  const { contact } = personalInfo;

  return (
    <footer className="bg-ink text-paper-dark py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display text-lg text-paper mb-1">TAfolio</p>
            <p className="text-sm text-paper-dark/70">
              Technical Artist Portfolio &copy; {new Date().getFullYear()}
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={`mailto:${contact.email}`}
              className="text-paper-dark/70 hover:text-gold transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper-dark/70 hover:text-gold transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            {contact.linkedin && (
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-paper-dark/70 hover:text-gold transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
