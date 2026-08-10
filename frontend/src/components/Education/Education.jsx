import { motion } from 'motion/react';
import { GraduationCap, Building2, Calendar, BookOpen, CheckCircle2 } from 'lucide-react';
import { education } from '../../data/education';

export default function Education() {
  return (
    <section id="education" className="py-20 relative bg-[#0d131f]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education Timeline
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">
            Academic qualifications and computer science degree studies.
          </p>
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Central Accent Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500/50 via-emerald-500/20 to-transparent -translate-x-1/2" />

          <div className="space-y-12">
            {education.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Point Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#0b0f17] border-2 border-emerald-400 flex items-center justify-center text-emerald-400 z-10 shadow-lg shadow-emerald-500/30">
                    <GraduationCap className="w-4 h-4" />
                  </div>

                  {/* Card Container */}
                  <div className="ml-12 sm:ml-0 sm:w-1/2 sm:px-8 w-full">
                    <div className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/10 space-y-4">
                      
                      {/* Period Badge */}
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <Calendar className="w-3 h-3" />
                          <span>{item.period}</span>
                        </span>
                        <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                          {item.status}
                        </span>
                      </div>

                      {/* Degree Title & Institution */}
                      <div>
                        <h3 className="text-xl font-bold text-white">{item.degree}</h3>
                        <div className="flex items-center gap-1.5 text-sm font-medium text-slate-300 mt-1">
                          <Building2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{item.institution}</span>
                        </div>
                        {item.affiliation && (
                          <p className="text-xs text-slate-400 mt-1 font-mono">
                            {item.affiliation}
                          </p>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Key Academic Focus Tags */}
                      {item.keyFocus && (
                        <div className="pt-2 space-y-2 border-t border-white/5">
                          <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                            Key Focus:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {item.keyFocus.map((focus, fIdx) => (
                              <span
                                key={fIdx}
                                className="px-2.5 py-1 rounded-md bg-[#0b0f17]/80 border border-white/10 text-xs text-slate-300 font-mono"
                              >
                                {focus}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
