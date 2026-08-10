import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  SiJavascript, 
  SiReact, 
  SiHtml5, 
  SiNodedotjs, 
  SiExpress, 
  SiPython, 
  SiC, 
  SiMongodb, 
  SiMysql, 
  SiGit, 
  SiGithub, 
  SiPostman 
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa';
import { VscCode } from 'react-icons/vsc';
import { Code, Terminal, Layers, Wrench, Database } from 'lucide-react';
import { skillCategories } from '../../data/skills';

// Icon Map for React Icons
const iconComponents = {
  SiJavascript,
  SiReact,
  SiHtml5,
  FaCss3Alt,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiC,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostman,
  VscCode
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const categoryIcons = {
    frontend: <Code className="w-4 h-4" />,
    backend: <Terminal className="w-4 h-4" />,
    database: <Database className="w-4 h-4" />,
    tools: <Wrench className="w-4 h-4" />
  };

  const filteredCategories = activeTab === 'all'
    ? skillCategories
    : skillCategories.filter(cat => cat.id === activeTab);

  return (
    <section id="skills" className="py-20 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Tech Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical Skills
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">
            Technologies and tools I utilize to build full-stack web applications.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'all'
                ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                : 'bg-[#131d2b] text-slate-300 hover:bg-[#1a273a] hover:text-white border border-white/10'
            }`}
          >
            All Skills
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === cat.id
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                  : 'bg-[#131d2b] text-slate-300 hover:bg-[#1a273a] hover:text-white border border-white/10'
              }`}
            >
              {categoryIcons[cat.id]}
              <span>{cat.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Skill Category Cards Grid */}
        <div className="space-y-8">
          {filteredCategories.map((category) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="glass-panel rounded-2xl p-6 border border-white/10 space-y-6"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {categoryIcons[category.id] || <Code className="w-4 h-4" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{category.name}</h3>
                    <p className="text-xs text-slate-400">{category.description}</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-emerald-400/80 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  {category.skills.length} Items
                </span>
              </div>

              {/* Skills Interactive Items Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {category.skills.map((skill, idx) => {
                  const IconComp = iconComponents[skill.icon] || Code;
                  return (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.03, y: -2 }}
                      className="p-4 rounded-xl bg-[#0b0f17]/70 border border-white/5 hover:border-emerald-500/30 transition-all group flex items-center gap-3.5 shadow-md"
                    >
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-2xl transition-transform group-hover:scale-110 shrink-0"
                        style={{ backgroundColor: `${skill.color}15`, color: skill.color }}
                      >
                        <IconComp />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors truncate">
                          {skill.name}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400 truncate">
                          {skill.category}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
