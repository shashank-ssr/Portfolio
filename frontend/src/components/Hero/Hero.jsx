import { motion } from 'motion/react';
import { ArrowRight, Download, Mail, ExternalLink } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { personalInfo } from '../../data/personal';

export default function Hero({ onOpenResume }) {
  const scrollToProjects = (e) => {
    e.preventDefault();
    const projectsSection = document.getElementById('projects');

    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentProjectUrl =
    'https://github.com/shashank-ssr/AISI-All-India-Sports-Information.git';

  return (
    <section
      id="home"
      className="relative pt-20 pb-14 md:pt-24 md:pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* Main Hero Information Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5 text-left -mt-16"
          >
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Full-Stack / MERN Developer</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Hi, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                  {personalInfo.name}
                </span>
              </h1>

              <p className="text-2xl sm:text-3xl font-bold text-slate-300 tracking-tight">
                Full-Stack Developer
              </p>
            </div>

            {/* Sub-tagline */}
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl font-normal leading-relaxed">
              {personalInfo.tagline}{' '}
              <span className="text-slate-300 font-medium">
                Passionate about engineering clean MERN stack architectures
                and modern user experiences.
              </span>
            </p>

            {/* CTA Buttons */}
            <div className="pt-1 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm sm:text-base hover:bg-emerald-400 transition-all duration-200 shadow-xl shadow-emerald-500/25 active:scale-95 group"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#131d2b] hover:bg-[#1a273a] text-slate-200 hover:text-white border border-white/10 hover:border-emerald-500/30 font-semibold text-sm sm:text-base transition-all duration-200 active:scale-95"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Links Row */}
            <div className="pt-1 flex items-center gap-4 text-slate-400 mt-5">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                Connect:
              </span>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-[#131d2b] border border-white/10 hover:border-emerald-500/40 text-slate-300 hover:text-emerald-400 hover:bg-[#1a273a] transition-all"
                aria-label="GitHub Profile"
              >
                <FaGithub className="w-5 h-5" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-[#131d2b] border border-white/10 hover:border-emerald-500/40 text-slate-300 hover:text-emerald-400 hover:bg-[#1a273a] transition-all"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedinIn className="w-5 h-5" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2.5 rounded-lg bg-[#131d2b] border border-white/10 hover:border-emerald-500/40 text-slate-300 hover:text-emerald-400 hover:bg-[#1a273a] transition-all"
                aria-label="Email Me"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Developer Workspace Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl glass-panel p-6 sm:p-7 border border-white/10 shadow-2xl shadow-black/50 space-y-5">

              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>

                  <span className="text-xs font-mono text-slate-400 ml-2">
                    shashank@dev-workspace
                  </span>
                </div>

                <div className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
                  active_session
                </div>
              </div>

              {/* Workspace Information */}
              <div className="space-y-3.5 font-mono text-xs sm:text-sm">

                {/* Status */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-[#0b0f17]/60 border border-white/5">
                  <span className="text-slate-400 uppercase tracking-wider text-[11px]">
                    STATUS
                  </span>

                  <div className="flex items-center gap-2 font-semibold text-emerald-400">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                    </span>

                    <span>
                      {personalInfo.workspaceStatus?.status || 'Building'}
                    </span>
                  </div>
                </div>

                {/* Current Project */}
                <div className="p-3 rounded-lg bg-[#0b0f17]/60 border border-white/5 space-y-2">
                  <span className="text-slate-400 uppercase tracking-wider text-[11px]">
                    CURRENT PROJECT
                  </span>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-slate-100 font-bold text-base">
                      All India Sports Information
                    </span>

                    <a
                      href={currentProjectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                      aria-label="Open AISI GitHub repository"
                    >
                      GitHub
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Development Focus */}
                <div className="p-3 rounded-lg bg-[#0b0f17]/60 border border-white/5 space-y-1">
                  <span className="text-slate-400 uppercase tracking-wider text-[11px]">
                    FOCUS
                  </span>

                  <div className="text-slate-200 font-semibold">
                    MERN Stack Development
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="p-3 rounded-lg bg-[#0b0f17]/60 border border-white/5 space-y-2">
                  <span className="text-slate-400 uppercase tracking-wider text-[11px]">
                    STACK
                  </span>

                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'MongoDB',
                      'Express.js',
                      'React',
                      'Node.js',
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Development Mode */}
                <div className="p-3 rounded-lg bg-[#0b0f17]/60 border border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 uppercase tracking-wider text-[11px]">
                      DEVELOPMENT
                    </span>

                    <span className="text-emerald-400 text-[11px] font-semibold">
                      In Progress
                    </span>
                  </div>
                </div>

              </div>

              {/* Project Footer */}
              <div className="pt-1 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>building: AISI</span>

                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  MERN
                </span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}