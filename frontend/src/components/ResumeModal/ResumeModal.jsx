import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Download,
  FileText,
  GraduationCap,
  Code2,
  Briefcase,
  Award,
  ExternalLink,
} from 'lucide-react';
import { personalInfo } from '../../data/personal';

export default function ResumeModal({ isOpen, onClose }) {
  const resumeUrl = '/resume/Shashank-Singh.pdf';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{
              type: 'spring',
              damping: 25,
              stiffness: 300,
            }}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl glass-panel p-6 sm:p-8 border border-white/10 shadow-2xl"
          >

            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  <FileText className="w-6 h-6" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-white">
                    {personalInfo.name}
                  </h2>

                  <p className="text-xs font-mono text-emerald-400 mt-1">
                    Full-Stack / MERN Developer
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-[#131d2b] hover:bg-[#1a273a] text-slate-400 hover:text-white border border-white/10 transition-colors"
                aria-label="Close Resume Overview"
              >
                <X className="w-5 h-5" />
              </button>

            </div>

            {/* Professional Summary */}
            <div className="mt-6 space-y-2">

              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Professional Summary
              </h3>

              <div className="p-4 rounded-xl bg-[#0b0f17]/70 border border-white/5">
                <p className="text-sm leading-relaxed text-slate-300">
                  MCA student and Full-Stack Developer with experience as a
                  Power Platform Intern. Proficient in MERN stack, Node.js,
                  Express.js, Python, JavaScript, and MongoDB, with hands-on
                  experience building responsive web applications and
                  practical solutions.
                </p>
              </div>

            </div>

            {/* Education */}
            <div className="mt-6 space-y-3">

              <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider font-mono">
                <GraduationCap className="w-4 h-4 text-emerald-400" />
                Education
              </h3>

              <div className="space-y-2">

                <div className="p-3 rounded-lg bg-[#0b0f17]/60 border border-white/5">
                  <div className="font-bold text-white">
                    Master of Computer Applications (MCA)
                  </div>

                  <div className="text-sm text-slate-400">
                    Poornima University · 2025–Present
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#0b0f17]/60 border border-white/5">
                  <div className="font-bold text-white">
                    Bachelor of Computer Applications (BCA)
                  </div>

                  <div className="text-sm text-slate-400">
                    VNSGU, Surat · 2022–2025
                  </div>
                </div>

              </div>

            </div>

            {/* Experience */}
            <div className="mt-6 space-y-3">

              <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider font-mono">
                <Briefcase className="w-4 h-4 text-emerald-400" />
                Experience
              </h3>

              <div className="p-4 rounded-xl bg-[#0b0f17]/60 border border-white/5">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div className="font-bold text-white">
                    Power Platform Intern
                  </div>

                  <span className="text-xs font-mono text-emerald-400">
                    May 2026 – July 2026
                  </span>
                </div>

                <div className="text-sm text-slate-400 mt-1">
                  Demotic Technologies
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mt-3">
                  Designed SharePoint site structures and data repositories,
                  developed automated workflows using Power Automate,
                  created custom SPFx components using React.js, and built
                  data-driven Power Apps.
                </p>

              </div>

            </div>

            {/* Technical Skills */}
            <div className="mt-6 space-y-3">

              <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider font-mono">
                <Code2 className="w-4 h-4 text-emerald-400" />
                Technical Skills
              </h3>

              <div className="flex flex-wrap gap-1.5">

                {[
                  'Python',
                  'JavaScript',
                  'HTML5',
                  'CSS3',
                  'MySQL',
                  'MongoDB',
                  'REST APIs',
                  'OOPs',
                  'DBMS',
                  'Data Structures',
                  'React.js',
                  'Node.js',
                  'Express.js',
                  'Git',
                  'GitHub',
                  'VS Code',
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-mono"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </div>

            {/* Projects */}
            {/* Projects */}
            <div className="mt-6 space-y-3">

              <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider font-mono">
                <FileText className="w-4 h-4 text-emerald-400" />
                Featured Projects
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                <div className="p-3 rounded-lg bg-[#0b0f17]/60 border border-white/5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-bold text-white">ShopSphere</div>
                    <span className="text-[10px] text-amber-400">In Progress</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    AI-Powered E-commerce Platform
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-2">
                    React · Node.js · Express.js · MongoDB · Redux Toolkit
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#0b0f17]/60 border border-white/5">
                  <div className="font-bold text-white">ResumeCraft</div>
                  <div className="text-xs text-slate-400 mt-1">
                    AI-Powered Resume Builder
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-2">
                    React · Node.js · Express.js · MongoDB · Gemini API
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#0b0f17]/60 border border-white/5">
                  <div className="font-bold text-white">CarePlus</div>
                  <div className="text-xs text-slate-400 mt-1">
                    Healthcare Management System
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-2">
                    React · Python · Flask · MongoDB · JWT
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#0b0f17]/60 border border-white/5">
                  <div className="font-bold text-white">RakthSethu</div>
                  <div className="text-xs text-slate-400 mt-1">
                    Blood Bank Management System
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-2">
                    React · Node.js · Express.js · MongoDB
                  </div>
                </div>

              </div>
            </div>

            {/* Achievements */}
            <div className="mt-6 space-y-3">

              <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider font-mono">
                <Award className="w-4 h-4 text-emerald-400" />
                Achievements
              </h3>

              <div className="p-4 rounded-xl bg-[#0b0f17]/60 border border-white/5 space-y-2 text-sm text-slate-300">

                <p>
                  • 1st Rank in District-Level Judo and represented Surat City
                  at the State-Level School Games.
                </p>

                <p>
                  • Silver Medal – 2nd Position at University-Level
                  Inter-College Games, South Gujarat (2024–25).
                </p>

                <p>
                  • Bronze Medal – 3rd Position at University-Level
                  Inter-College Games, South Gujarat (2023–24).
                </p>

              </div>

            </div>

            {/* Certifications */}
            <div className="mt-6 space-y-3">

              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Certifications
              </h3>

              <div className="p-4 rounded-xl bg-[#0b0f17]/60 border border-white/5 text-sm text-slate-300 space-y-2">

                <p>• Consumer Psychology – NPTEL, IIT Guwahati</p>
                <p>• Google Cloud Career Launchpad – Data Analytics Track (2026)</p>
                <p>• Introduction To Internet Of Things – NPTEL, IIT Kharagpur</p>

              </div>

            </div>

            {/* Actions */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row gap-3">

              {/* Download actual PDF */}
              <a
                href={resumeUrl}
                download="Shashank-Singh-Resume.pdf"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/20"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </a>

              {/* Open PDF */}
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#131d2b] hover:bg-[#1a273a] text-slate-200 border border-white/10 font-semibold text-sm transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                View PDF
              </a>

            </div>

          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}