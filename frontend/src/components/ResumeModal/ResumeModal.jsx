import { motion, AnimatePresence } from 'motion/react';
import { X, Download, FileText, CheckCircle2, GraduationCap, Code2, Mail, Phone, ExternalLink } from 'lucide-react';
import { personalInfo } from '../../data/personal';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl glass-panel p-6 sm:p-8 border border-white/10 shadow-2xl z-10 space-y-6"
        >
          {/* Header */}
          <div className="flex items-start justify-between pb-4 border-b border-white/10 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  {personalInfo.name} — Resume Overview
                </h2>
                <p className="text-xs font-mono text-emerald-400">
                  {personalInfo.role}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-[#131d2b] hover:bg-[#1a273a] text-slate-400 hover:text-white border border-white/10 transition-colors"
              aria-label="Close Resume Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Contact Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-300 p-3 rounded-xl bg-[#0b0f17] border border-white/5">
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>{personalInfo.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{personalInfo.phone}</span>
            </div>
          </div>

          {/* Education Summary */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider font-mono">
              <GraduationCap className="w-4 h-4 text-emerald-400" />
              <span>Education</span>
            </h3>
            <div className="space-y-2 text-xs sm:text-sm text-slate-300">
              <div className="p-3 rounded-lg bg-[#0b0f17]/60 border border-white/5">
                <div className="font-bold text-white">Master of Computer Applications (MCA)</div>
                <div className="text-slate-400">Poornima University, Jaipur — Pursuing</div>
              </div>
              <div className="p-3 rounded-lg bg-[#0b0f17]/60 border border-white/5">
                <div className="font-bold text-white">Bachelor of Computer Applications (BCA)</div>
                <div className="text-slate-400">DollyBen Desai Institute (DDICAS), VNSGU — Graduated</div>
              </div>
            </div>
          </div>

          {/* Key Skills */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider font-mono">
              <Code2 className="w-4 h-4 text-emerald-400" />
              <span>Technical Skills</span>
            </h3>
            <div className="flex flex-wrap gap-1.5 text-xs font-mono">
              {['JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'C', 'HTML5', 'CSS3', 'Git', 'GitHub', 'Postman', 'VS Code'].map((skill, i) => (
                <span key={i} className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Featured Projects */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider font-mono">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Featured Current Projects</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              <div className="p-2.5 rounded-lg bg-[#0b0f17]/60 border border-white/5">
                <span className="font-bold text-white block">ResumeCraft</span>
                <span className="text-slate-400 text-[11px]">Modern Resume Builder App</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#0b0f17]/60 border border-white/5">
                <span className="font-bold text-white block">CampusHire</span>
                <span className="text-slate-400 text-[11px]">Placement Drive Portal</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
            <p className="text-xs text-slate-400 font-mono">
              You can connect direct resume PDF in <code className="text-emerald-400">/public/resume/</code>
            </p>

            <a
              href={`mailto:${personalInfo.email}?subject=Request for Shashank Singh Resume`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all shadow-md shadow-emerald-500/20"
            >
              <Download className="w-4 h-4" />
              <span>Request PDF Resume</span>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
