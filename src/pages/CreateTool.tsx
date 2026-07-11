import { motion } from 'motion/react';
import { Settings, Play, Download, Save, RefreshCw, Layers, Monitor, Image as ImageIcon, Briefcase, Type } from 'lucide-react';
import { useState } from 'react';
import { variants } from '../config/motion';

export default function CreateTool() {
  const [activeTab, setActiveTab] = useState<'image' | 'brand' | 'content'>('image');
  const [archetype, setArchetype] = useState('Boutique Skincare Brand');
  const [copyPlatform, setCopyPlatform] = useState('Instagram');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [generatedText, setGeneratedText] = useState<string | null>(null);

  const archetypes = [
    'Boutique Skincare Brand',
    'Tech Startup (Fintech)',
    'Fashion E-commerce',
    'Consulting Firm',
    'Local Coffee Roaster'
  ];

  const platforms = [
    'Instagram',
    'LinkedIn',
    'Twitter / X',
    'Email Newsletter',
    'Website Copy'
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate generation delay - NOTE: NO LIVE API INTEGRATION YET
    setTimeout(() => {
      if (activeTab === 'image' || activeTab === 'brand') {
        setGeneratedImageUrl(`https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop`);
        setGeneratedText(null);
      } else if (activeTab === 'documents' as any) {
        setGeneratedText(`[Document Template: ${archetype}]\n\nCONFIDENTIAL - INTERNAL STRATEGY\n\nPrompt Focus: ${prompt}\n\n1. Executive Summary\n- This document provides the foundational alignment based on the provided brief.\n\n2. Key Objectives\n- Expand market share\n- Cultivate a resonant aesthetic\n\n[End of Document Placeholder]`);
        setGeneratedImageUrl(null);
      } else {
        setGeneratedText(`[${copyPlatform} Generated Content]\n\n"This is a placeholder for the generated ${copyPlatform} copy based on your prompt: ${prompt}"\n\n#${archetype.replace(/[^a-zA-Z]/g, '')} #Future`);
        setGeneratedImageUrl(null);
      }
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="flex-1 bg-[#050505] text-white flex flex-col md:flex-row overflow-hidden">
      {/* Control Panel (Left) */}
      <aside className="w-full md:w-80 border-r border-white/10 bg-[#0A0A0A] flex flex-col">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-lg">Create Tools</h2>
            <p className="text-xs text-white/50">Creator Tier • Nano Banana Core</p>
          </div>
        </div>
        
        <div className="flex border-b border-white/10">
          {[
            { id: 'image', icon: <ImageIcon className="w-4 h-4"/>, label: 'Image' },
            { id: 'brand', icon: <Briefcase className="w-4 h-4"/>, label: 'Brand' },
            { id: 'content', icon: <Type className="w-4 h-4"/>, label: 'Copy' },
            { id: 'documents', icon: <Layers className="w-4 h-4"/>, label: 'Docs' },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => { setActiveTab(tab.id as any); setGeneratedImageUrl(null); setGeneratedText(null); }}
              className={`flex-1 py-3 text-xs font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${activeTab === tab.id ? 'border-purple-500 text-white' : 'border-transparent text-white/50 hover:text-white/80'}`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <div>
            <h3 className="text-sm font-medium mb-4 text-white/80">Business Archetype</h3>
            <select 
              value={archetype}
              onChange={(e) => setArchetype(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-500/50"
            >
              {archetypes.map(a => <option key={a} value={a}>{a}</option>)}
              <option disabled>+ 495 more archetypes...</option>
            </select>
            <p className="text-xs text-white/40 mt-2">
              Contextualizes the generation output to match your brand tone.
            </p>
          </div>

          {activeTab === 'content' && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
              <h3 className="text-sm font-medium mb-4 text-white/80">Destination Platform</h3>
              <select 
                value={copyPlatform}
                onChange={(e) => setCopyPlatform(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-500/50"
              >
                {platforms.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </motion.div>
          )}

          <div>
            <h3 className="text-sm font-medium mb-4 text-white/80">
              {activeTab === 'image' ? 'Image Prompt' : activeTab === 'brand' ? 'Brand Requirements' : activeTab === 'documents' ? 'Document Requirements' : 'Content Brief'}
            </h3>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want to generate..."
              className="w-full h-32 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-500/50 resize-none"
            />
          </div>

        </div>

        <div className="p-6 border-t border-white/10">
          <button 
            onClick={handleGenerate}
            disabled={isGenerating || !prompt}
            className="w-full py-3 rounded-lg bg-white text-black font-medium hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
            {isGenerating ? 'Generating...' : 'Generate Asset'}
          </button>
        </div>
      </aside>

      {/* Workspace (Right) */}
      <main className="flex-1 flex flex-col relative bg-[#111]">
        {/* Topbar */}
        <div className="h-14 border-b border-white/10 flex items-center justify-between px-6 bg-[#0A0A0A]">
          <div className="text-sm font-medium text-white/70">
            Preview Environment
          </div>
          <div className="flex items-center gap-2">
             <button className="flex items-center gap-2 px-4 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-xs font-medium text-white/70">
               <Download className="w-3 h-3" /> Export
             </button>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto flex items-center justify-center p-8 relative">
           <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
           
           <div className="relative w-full max-w-2xl bg-black rounded-2xl border border-white/10 shadow-2xl overflow-hidden min-h-[400px] flex items-center justify-center p-8">
             {!generatedImageUrl && !generatedText && !isGenerating && (
                <div className="text-center text-white/30 flex flex-col items-center gap-4">
                  <ImageIcon className="w-12 h-12 opacity-50" />
                  <p className="text-sm">Output will appear here.<br/>Powered by Google Nano Banana / Hugging Face.</p>
                </div>
             )}

             {isGenerating && (
               <div className="flex flex-col items-center gap-4 text-white/50">
                 <RefreshCw className="w-8 h-8 animate-spin text-purple-500" />
                 <p className="text-sm animate-pulse">Running inference on {archetype} model...</p>
               </div>
             )}

             {generatedImageUrl && !isGenerating && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full h-full"
                >
                  <img src={generatedImageUrl} alt="Generated asset" className="w-full h-full object-cover rounded-xl" />
                </motion.div>
             )}

             {generatedText && !isGenerating && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full h-full text-left"
                >
                  <pre className="whitespace-pre-wrap font-sans text-white/80 leading-relaxed text-sm bg-white/5 p-6 rounded-xl border border-white/10">
                    {generatedText}
                  </pre>
                </motion.div>
             )}
           </div>
        </div>
      </main>
    </div>
  );
}
