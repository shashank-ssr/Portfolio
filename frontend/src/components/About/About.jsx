import { motion } from 'motion/react';
import { GraduationCap, Code2, Sparkles, CheckCircle2, Terminal, BookOpen } from 'lucide-react';
import { personalInfo } from '../../data/personal';

export default function About() {
  const highlights = [
    { title: 'Practical Applications', desc: 'Designing software that solves real user requirements cleanly.' },
    { title: 'Continuous Learning', desc: 'Expanding expertise across modern frameworks and architecture.' },
    { title: 'Problem Solving', desc: 'Translating complex requirements into efficient code.' },
    { title: 'Modern Web Tech', desc: 'Leveraging React.js, Express, Node.js, and MongoDB ecosystems.' }
  ];

  return (
    <section id="about" className="py-20 relative bg-[#0d131f]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>Developer Overview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Main Bio Text Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg">
              <p>
                I am a <strong className="text-white">BCA graduate</strong> currently pursuing my{' '}
                <strong className="text-white">Master of Computer Applications (MCA)</strong> at Poornima University, Jaipur. My core focus centers on full-stack web development and engineering practical, responsive web applications.
              </p>
              <p className="text-slate-400 text-sm sm:text-base">
                I enjoy translating product concepts into functional web software. I focus on building practical applications, from my ongoing e-commerce project, <span className="text-emerald-400 font-medium">ShopSphere</span>, to completed projects like <span className="text-emerald-400 font-medium">ResumeCraft</span> and <span className="text-emerald-400 font-medium">CarePlus</span>.
              </p>
            </div>

            {/* Core Focus Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#0b0f17]/70 border border-white/5 space-y-1">
                  <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Info & Stats Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {personalInfo.quickStats.map((stat, index) => (
              <div
                key={index}
                className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  {index === 0 ? <GraduationCap className="w-5 h-5" /> :
                    index === 1 ? <BookOpen className="w-5 h-5" /> :
                      index === 2 ? <Code2 className="w-5 h-5" /> :
                        <Sparkles className="w-5 h-5" />}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">{stat.label}</h3>
                  <p className="text-xs font-mono text-emerald-400 mt-1">{stat.detail}</p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
