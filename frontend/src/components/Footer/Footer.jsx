import { Mail, Terminal } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { personalInfo } from '../../data/personal';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070a10] border-t border-white/10 py-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand Info */}
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold font-mono text-white">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-xs font-mono text-emerald-400/90">
              {personalInfo.role}
            </p>
          </div>

          {/* Quick Links / Socials */}
          <div className="flex items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#131d2b] border border-white/10 hover:border-emerald-500/40 text-slate-400 hover:text-emerald-400 transition-all"
              aria-label="GitHub Profile"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#131d2b] border border-white/10 hover:border-emerald-500/40 text-slate-400 hover:text-emerald-400 transition-all"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedinIn className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-lg bg-[#131d2b] border border-white/10 hover:border-emerald-500/40 text-slate-400 hover:text-emerald-400 transition-all"
              aria-label="Email Contact"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-xs font-mono text-slate-500 text-center md:text-right space-y-0.5 mb-4 md:mb-0">
            <div>© {currentYear} {personalInfo.name}. All rights reserved.</div>
          </div>

        </div>
      </div>
    </footer>
  );
}
