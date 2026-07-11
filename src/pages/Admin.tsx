import { Shield, Lock, AlertTriangle, Database, Activity } from 'lucide-react';

export default function Admin() {
  return (
    <div className="min-h-screen bg-[#050505] text-white pt-20 pb-32 px-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 pb-8 border-b border-red-500/20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 mb-4">
            <Shield className="w-3 h-3" />
            RESTRICTED ACCESS
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">CEO Control Room</h1>
          <p className="text-white/50">Global configuration and network health monitoring.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 rounded-2xl border border-white/10 bg-[#0A0A0A]">
            <h3 className="font-semibold text-sm mb-4 text-white/70">Global Design Tokens</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-white/50 block mb-1">Primary Network Accent</label>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-purple-500" />
                  <input type="text" value="#A855F7" readOnly className="bg-white/5 border border-white/10 rounded px-2 py-1 text-xs w-full font-mono" />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 block mb-1">Base Animation Easing</label>
                <input type="text" value="0.4, 0, 0.2, 1" readOnly className="bg-white/5 border border-white/10 rounded px-2 py-1 text-xs w-full font-mono" />
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-[#0A0A0A]">
            <h3 className="font-semibold text-sm mb-4 text-white/70">Governance Queue</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm p-3 bg-white/5 rounded-lg border border-white/5">
                <span className="truncate">"African Matrix Splash"</span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-yellow-500/20 text-yellow-400 font-bold">PENDING</span>
              </div>
              <div className="flex items-center justify-between text-sm p-3 bg-white/5 rounded-lg border border-white/5">
                <span className="truncate">"E-comm Hover Effect"</span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-green-500/20 text-green-400 font-bold">APPROVED</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-red-500/10 bg-red-500/5">
            <h3 className="font-semibold text-sm mb-4 text-red-400 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> System Alerts
            </h3>
            <div className="text-xs text-red-200/70 space-y-2">
              <p>• Node 4 in Lagos region showing 120ms latency spike.</p>
              <p>• Database auto-scale triggered for user cluster.</p>
            </div>
            <button className="mt-6 w-full py-2 rounded border border-red-500/30 text-red-400 text-xs font-bold hover:bg-red-500/10 transition-colors">
              OVERRIDE SCALING
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
