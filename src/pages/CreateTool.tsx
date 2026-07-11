import { motion } from 'motion/react';
import { Settings, Play, Download, Save, RefreshCw, Layers, Monitor, Image as ImageIcon, Briefcase, Type, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { variants } from '../config/motion';
import { imageModels, textModels } from '../config/models';

import { supabase } from '../lib/supabase';

export default function CreateTool() {
  const [activeTab, setActiveTab] = useState<'image' | 'brand' | 'content'>('image');
  const [contentType, setContentType] = useState<'copy' | 'document'>('copy');
  const [archetype, setArchetype] = useState('Boutique Skincare Brand');
  
  // Image Tab States
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [temperature, setTemperature] = useState('0.7');
  const [referenceImage, setReferenceImage] = useState<File | null>(null);
  const [instructions, setInstructions] = useState('');

  // Brand Tab States
  const [brandOutputType, setBrandOutputType] = useState('Logo');
  const [colorPalette, setColorPalette] = useState('');
  const [brandMood, setBrandMood] = useState('Minimalist');

  // Content/Copy Tab States
  const [copyPlatform, setCopyPlatform] = useState('Instagram');
  const [documentType, setDocumentType] = useState('Invoice');
  
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [generatedText, setGeneratedText] = useState<string | null>(null);
  const [generatedDocumentUrl, setGeneratedDocumentUrl] = useState<string | null>(null);

  // Export States
  const [showExportOptions, setShowExportOptions] = useState(false);
  const [imageResolution, setImageResolution] = useState<'1K' | '2K'>('1K');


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

  const documentTypes = [
    'Invoice',
    'Proposal',
    'Brand Guidelines',
    'Business Letter',
    'Strategy Brief'
  ];

  const brandOutputTypes = [
    'Logo',
    'Product Photo',
    'Social Post',
    'Packaging Mockup'
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGeneratedImageUrl(null);
    setGeneratedText(null);
    setGeneratedDocumentUrl(null);
    setShowExportOptions(false);

    try {
      let finalPrompt = prompt;
      if (activeTab === 'image') {
        finalPrompt = `Aspect Ratio: ${aspectRatio}\nTemperature: ${temperature}\nInstructions: ${instructions}\n\n${prompt}`;
      } else if (activeTab === 'brand') {
        finalPrompt = `Output Type: ${brandOutputType}\nColor Palette: ${colorPalette}\nMood: ${brandMood}\n\n${prompt}`;
      } else if (activeTab === 'content') {
        if (contentType === 'copy') {
          finalPrompt = `Platform: ${copyPlatform}\n\n${prompt}`;
        } else {
          finalPrompt = `Document Type: ${documentType}\n\n${prompt}`;
        }
      }

      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token || '';

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({
          task: activeTab,
          contentType,
          documentType,
          prompt: finalPrompt,
          businessArchetype: archetype
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.details ? `${data.error} - ${data.details}` : (data.error || 'Failed to generate'));
      }

      if (data.imageUrl) {
        setGeneratedImageUrl(data.imageUrl);
      } else if (data.documentUrl) {
        setGeneratedDocumentUrl(data.documentUrl);
      } else if (data.text) {
        setGeneratedText(data.text);
      }
    } catch (err: any) {
      setGeneratedText(`Error: ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportCSV = () => {
    if (!generatedText) return;
    // Simple naive CSV export from text
    const blob = new Blob([generatedText], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "invoice.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportImage = () => {
    if (!generatedImageUrl) return;
    const link = document.createElement("a");
    link.setAttribute("href", generatedImageUrl);
    link.setAttribute("download", `generated_image_${imageResolution}.jpg`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex-1 bg-[#050505] text-white flex flex-col md:flex-row overflow-hidden">
      {/* Control Panel (Left) */}
      <aside className="w-full md:w-80 border-r border-white/10 bg-[#0A0A0A] flex flex-col overflow-y-auto">
        <div className="p-6 border-b border-white/10 flex items-center justify-between shrink-0">
          <div>
            <h2 className="font-bold text-lg">Create Tools</h2>
            <p className="text-xs text-white/50">Generation Engine</p>
          </div>
        </div>
        
        <div className="flex border-b border-white/10 shrink-0">
          {[
            { id: 'image', icon: <ImageIcon className="w-4 h-4"/>, label: 'Image' },
            { id: 'brand', icon: <Briefcase className="w-4 h-4"/>, label: 'Brand' },
            { id: 'content', icon: <Type className="w-4 h-4"/>, label: 'Text & Docs' },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => { setActiveTab(tab.id as any); setGeneratedImageUrl(null); setGeneratedText(null); setGeneratedDocumentUrl(null); }}
              className={`flex-1 py-3 text-xs font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${activeTab === tab.id ? 'border-purple-500 text-white' : 'border-transparent text-white/50 hover:text-white/80'}`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 p-6 space-y-6">
          <div>
            <h3 className="text-sm font-medium mb-3 text-white/80">Business Archetype</h3>
            <select 
              value={archetype}
              onChange={(e) => setArchetype(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-500/50"
            >
              {archetypes.map(a => <option key={a} value={a}>{a}</option>)}
              <option disabled>+ 495 more archetypes...</option>
            </select>
          </div>

          {activeTab === 'image' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div>
                <h3 className="text-sm font-medium mb-3 text-white/80">Aspect Ratio</h3>
                <div className="grid grid-cols-3 gap-2">
                  {['1:1', '16:9', '9:16'].map(ratio => (
                    <button
                      key={ratio}
                      onClick={() => setAspectRatio(ratio)}
                      className={`py-2 text-xs rounded-lg border ${aspectRatio === ratio ? 'bg-purple-500/20 border-purple-500 text-white' : 'border-white/10 text-white/50 hover:bg-white/5'}`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-3 text-white/80">Creativity (Temp)</h3>
                <input 
                  type="range" min="0" max="1" step="0.1" 
                  value={temperature} onChange={(e) => setTemperature(e.target.value)}
                  className="w-full accent-purple-500"
                />
                <div className="text-xs text-white/50 mt-1 text-right">{temperature}</div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-3 text-white/80">Reference Image</h3>
                <div className="border border-dashed border-white/20 rounded-lg p-4 text-center">
                  <input type="file" id="refImage" className="hidden" onChange={(e) => setReferenceImage(e.target.files?.[0] || null)} />
                  <label htmlFor="refImage" className="cursor-pointer text-xs text-white/50 hover:text-white/80">
                    {referenceImage ? referenceImage.name : '+ Upload Image'}
                  </label>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-3 text-white/80">Specific Instructions</h3>
                <input 
                  type="text" 
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="e.g. dramatic lighting, highly detailed"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-500/50"
                />
              </div>
            </motion.div>
          )}

          {activeTab === 'brand' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div>
                <h3 className="text-sm font-medium mb-3 text-white/80">Output Type</h3>
                <select 
                  value={brandOutputType}
                  onChange={(e) => setBrandOutputType(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-500/50"
                >
                  {brandOutputTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-3 text-white/80">Color Palette</h3>
                <input 
                  type="text" 
                  value={colorPalette}
                  onChange={(e) => setColorPalette(e.target.value)}
                  placeholder="e.g. Earth tones, Neon pink & cyan"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-500/50"
                />
              </div>

              <div>
                <h3 className="text-sm font-medium mb-3 text-white/80">Brand Mood</h3>
                <select 
                  value={brandMood}
                  onChange={(e) => setBrandMood(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-500/50"
                >
                  {['Minimalist', 'Luxurious', 'Playful', 'Corporate', 'Edgy'].map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
            </motion.div>
          )}

          {activeTab === 'content' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="flex gap-2">
                <button
                  onClick={() => setContentType('copy')}
                  className={`flex-1 py-2 text-xs rounded-lg border ${contentType === 'copy' ? 'bg-purple-500/20 border-purple-500 text-white' : 'border-white/10 text-white/50 hover:bg-white/5'}`}
                >
                  Short Copy
                </button>
                <button
                  onClick={() => setContentType('document')}
                  className={`flex-1 py-2 text-xs rounded-lg border ${contentType === 'document' ? 'bg-purple-500/20 border-purple-500 text-white' : 'border-white/10 text-white/50 hover:bg-white/5'}`}
                >
                  Documents
                </button>
              </div>

              {contentType === 'copy' ? (
                <div>
                  <h3 className="text-sm font-medium mb-3 text-white/80">Platform</h3>
                  <select 
                    value={copyPlatform}
                    onChange={(e) => setCopyPlatform(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-500/50"
                  >
                    {platforms.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              ) : (
                <div>
                  <h3 className="text-sm font-medium mb-3 text-white/80">Document Type</h3>
                  <select 
                    value={documentType}
                    onChange={(e) => setDocumentType(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-500/50"
                  >
                    {documentTypes.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              )}
            </motion.div>
          )}

          <div>
            <h3 className="text-sm font-medium mb-3 text-white/80">
              {activeTab === 'image' ? 'Image Prompt' : activeTab === 'brand' ? 'Prompt' : 'Content Brief'}
            </h3>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want to generate..."
              className="w-full h-32 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-500/50 resize-none"
            />
          </div>

        </div>

        <div className="p-6 border-t border-white/10 shrink-0">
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
        <div className="h-14 border-b border-white/10 flex items-center justify-between px-6 bg-[#0A0A0A] shrink-0">
          <div className="text-sm font-medium text-white/70">
            Preview Environment
          </div>
          <div className="flex items-center gap-2 relative">
             <button 
               onClick={() => setShowExportOptions(!showExportOptions)}
               className="flex items-center gap-2 px-4 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-xs font-medium text-white/70"
             >
               <Download className="w-3 h-3" /> Export Options
             </button>

             {showExportOptions && (
               <div className="absolute top-full right-0 mt-2 w-48 bg-[#111] border border-white/10 rounded-xl shadow-xl p-2 z-50">
                 {generatedImageUrl ? (
                   <div className="space-y-2">
                     <p className="text-xs text-white/40 px-2 pt-1">Select Resolution</p>
                     <button onClick={() => { setImageResolution('1K'); handleExportImage(); setShowExportOptions(false); }} className="w-full text-left px-3 py-2 text-sm hover:bg-white/5 rounded-lg flex items-center justify-between">
                       1K (Standard) {imageResolution === '1K' && <CheckCircle2 className="w-3 h-3" />}
                     </button>
                     <button className="w-full text-left px-3 py-2 text-sm text-white/30 rounded-lg flex items-center justify-between group relative cursor-not-allowed" title="2K requires Pro Upscaler model">
                       2K (HD)
                       <span className="hidden group-hover:block absolute right-full mr-2 w-max bg-black text-xs text-white p-1 px-2 rounded-md">Requires Pro Upscaler</span>
                     </button>
                   </div>
                 ) : generatedText ? (
                   <div className="space-y-2">
                     <p className="text-xs text-white/40 px-2 pt-1">Export Format</p>
                     {documentType === 'Invoice' ? (
                       <button onClick={() => { handleExportCSV(); setShowExportOptions(false); }} className="w-full text-left px-3 py-2 text-sm hover:bg-white/5 rounded-lg">
                         Download CSV
                       </button>
                     ) : (
                       <button onClick={async () => {
                          setShowExportOptions(false);
                          if (!generatedText) return;
                          
                          // Generate PDF dynamically so edits are included
                          try {
                              const response = await fetch('/api/export-pdf', {
                                  method: 'POST',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({
                                      text: generatedText,
                                      documentType,
                                      businessArchetype: archetype
                                  })
                              });
                              const data = await response.json();
                              if (data.documentUrl) {
                                  const link = document.createElement('a');
                                  link.href = data.documentUrl;
                                  link.download = `${documentType.toLowerCase().replace(/\s+/g, '_')}.pdf`;
                                  link.click();
                              }
                          } catch (e) {
                              console.error("PDF export failed", e);
                          }
                       }} className="w-full text-left px-3 py-2 text-sm hover:bg-white/5 rounded-lg">
                         Download PDF
                       </button>
                     )}
                   </div>
                 ) : (
                   <div className="px-3 py-2 text-xs text-white/50 text-center">Generate an asset first</div>
                 )}
               </div>
             )}
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto flex items-center justify-center p-8 relative">
           <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
           
           <div className="relative w-full max-w-2xl bg-black rounded-2xl border border-white/10 shadow-2xl overflow-hidden min-h-[400px] flex items-center justify-center p-8">
             {!generatedImageUrl && !generatedText && !isGenerating && (
                <div className="text-center text-white/30 flex flex-col items-center gap-4">
                  <ImageIcon className="w-12 h-12 opacity-50" />
                  <p className="text-sm">Output will appear here.</p>
                </div>
             )}

             {isGenerating && (
               <div className="flex flex-col items-center gap-4 text-white/50">
                 <RefreshCw className="w-8 h-8 animate-spin text-purple-500" />
                 <p className="text-sm animate-pulse">Running generation...</p>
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

             {generatedDocumentUrl && !isGenerating && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full h-full"
                >
                  <iframe src={generatedDocumentUrl} className="w-full h-full rounded-xl bg-white" title="Generated PDF" />
                </motion.div>
             )}

             {generatedText && !isGenerating && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full h-full text-left flex flex-col"
                >
                  <textarea 
                    className="w-full flex-1 bg-white/5 border border-white/10 rounded-xl p-6 font-sans text-white/90 leading-relaxed text-sm resize-none focus:outline-none focus:border-purple-500/50"
                    value={generatedText}
                    onChange={(e) => setGeneratedText(e.target.value)}
                  />
                  {activeTab === 'content' && contentType === 'document' && documentType !== 'Invoice' && (
                    <div className="mt-4 shrink-0 flex justify-end">
                      <span className="text-xs text-white/50">Note: PDF export will include your manual edits.</span>
                    </div>
                  )}
                </motion.div>
             )}
           </div>
        </div>
      </main>
    </div>
  );
}
