import { motion } from 'motion/react';
import { Wand2, Layers, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function Grow() {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pt-20 pb-32 px-6 flex items-center justify-center">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">The Growth Wizard</h1>
          <p className="text-white/50">Guided setup to select your vibe, map content, and deploy.</p>
        </div>

        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-white/10 z-0" />
          {[1, 2, 3, 4].map(s => (
            <div key={s} className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= s ? 'bg-purple-600 text-white' : 'bg-[#111] border border-white/20 text-white/50'}`}>
              {step > s ? <CheckCircle className="w-5 h-5" /> : s}
            </div>
          ))}
        </div>

        <div className="p-8 rounded-3xl border border-white/10 bg-white/[0.02] min-h-[400px] flex flex-col">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex-1">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2"><Wand2 className="w-5 h-5" /> Select Vibe</h2>
              <div className="grid grid-cols-2 gap-4">
                {['Minimal Tech', 'African Diaspora', 'Editorial Elegance', 'Brutalist Corporate'].map(vibe => (
                  <div key={vibe} className="p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 cursor-pointer transition-colors text-center font-medium">
                    {vibe}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex-1">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2"><Layers className="w-5 h-5" /> Content Mapping</h2>
              <div className="space-y-4">
                <input type="text" placeholder="Project Name" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-white/30" />
                <textarea placeholder="Describe your business goals..." className="w-full h-32 bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-white/30 resize-none" />
              </div>
            </motion.div>
          )}

          <div className="mt-8 flex justify-between">
            <button 
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="px-6 py-2 rounded-lg border border-white/10 text-white/50 hover:text-white disabled:opacity-50"
            >
              Back
            </button>
            <button 
              onClick={() => setStep(Math.min(4, step + 1))}
              className="px-6 py-2 rounded-lg bg-white text-black font-medium hover:bg-white/90"
            >
              {step === 4 ? 'Deploy to Vercel' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
