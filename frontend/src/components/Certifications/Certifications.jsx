import { motion } from 'motion/react';
import { Award, ShieldCheck, Database, FileSpreadsheet, Search, CheckCircle2 } from 'lucide-react';
import { certifications } from '../../data/certifications';

export default function Certifications() {
  const iconMap = {
    "Database Concepts": <Database className="w-5 h-5 text-emerald-400" />,
    "Certificate in Network Security": <ShieldCheck className="w-5 h-5 text-teal-400" />,
    "Certificate in Project Management": <FileSpreadsheet className="w-5 h-5 text-cyan-400" />,
    "Basics of Digital Marketing": <Award className="w-5 h-5 text-emerald-400" />,
    "Introduction to SEO": <Search className="w-5 h-5 text-emerald-400" />
  };

  return (
    <section id="certifications" className="py-20 relative bg-[#0b0f17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Learning & Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certifications
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">
            Certificates completed alongside formal academic curriculum.
          </p>
        </div>

        {/* Compact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-panel glass-panel-hover rounded-2xl p-5 border border-white/10 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-[#0b0f17] border border-white/10">
                    {iconMap[cert.title] || <Award className="w-5 h-5 text-emerald-400" />}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {cert.tag}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">{cert.title}</h3>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">{cert.category}</p>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Curriculum Completion</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
