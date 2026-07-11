import { motion } from 'motion/react';
import { Search, Filter, Code, Play, ArrowRight, Zap, Copy, Check, Image as ImageIcon, Type } from 'lucide-react';
import { useState } from 'react';
import { variants } from '../config/motion';
import { prompts } from '../data/prompts';

export default function Codex() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTypeFilter, setActiveTypeFilter] = useState('All');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleCopy = (id: number, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredPrompts = prompts.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = activeTypeFilter === 'All' || p.type === activeTypeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pt-10 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <motion.div variants={variants.fadeInUp} initial="hidden" animate="show" className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/70 mb-4">
                <Zap className="w-3 h-3 text-yellow-500" />
                TIER 2: THE PRODUCT ENGINE
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">The Prompt Codex</h1>
              <p className="text-white/50 max-w-xl">A curated seed batch towards our 10,000+ prompt goal across Motion, Image Generation, and Brand Identity. The fuel for your build matrix, optimized for global scale and resilient across all network conditions.</p>
            </div>
          </motion.div>
        </header>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar / Filters */}
          <aside className="w-full md:w-64 flex-shrink-0 space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input 
                type="text" 
                placeholder="Search 10,000+ prompts..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-colors"
              />
            </div>
            
            <div className="border border-white/10 rounded-xl p-5 bg-white/[0.02]">
              <div className="flex items-center gap-2 mb-4 text-sm font-medium text-white/70">
                <Filter className="w-4 h-4" /> Asset Type
              </div>
              <div className="space-y-4">
                <div className="flex flex-col gap-2">
                  {['All', 'Motion', 'Image', 'Content'].map(t => (
                    <label key={t} className="flex items-center gap-2 text-sm text-white/70 hover:text-white cursor-pointer">
                      <input 
                        type="radio" 
                        name="type" 
                        className="bg-black border-white/20 text-white focus:ring-0" 
                        checked={activeTypeFilter === t}
                        onChange={() => setActiveTypeFilter(t)}
                      />
                      {t}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Grid */}
          <main className="flex-1 grid grid-cols-1 xl:grid-cols-2 gap-6">
            {filteredPrompts.map((prompt, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (i % 10) * 0.05 }}
                key={prompt.id} 
                className="group border border-white/10 rounded-2xl bg-white/[0.02] hover:bg-white/[0.04] transition-all overflow-hidden flex flex-col"
              >
                <div className="p-6 flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/50 group-hover:text-white transition-colors">
                        {prompt.type === 'Motion' ? <Play className="w-4 h-4" /> : prompt.type === 'Image' ? <ImageIcon className="w-4 h-4" /> : <Type className="w-4 h-4" />}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{prompt.title}</h3>
                        <div className="flex items-center gap-2 text-xs font-mono text-white/40 mt-1">
                          <span>{prompt.category}</span> • <span>{prompt.type}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-white/60 mb-6 leading-relaxed">
                    {prompt.description}
                  </p>
                </div>
                <div className="px-6 py-4 border-t border-white/5 bg-black/40 flex items-center justify-between">
                  <div className="text-xs font-mono text-white/30 truncate flex-1 mr-4">
                    {prompt.code}
                  </div>
                  <button 
                    onClick={() => handleCopy(prompt.id, prompt.code)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-xs font-medium shrink-0"
                  >
                    {copiedId === prompt.id ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                    {copiedId === prompt.id ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </motion.div>
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}
