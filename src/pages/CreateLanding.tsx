import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Image as ImageIcon, Zap, Shield, Cpu, Layers } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { variants } from '../config/motion';

export default function CreateLanding() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCreateCTA = () => {
    if (isAuthenticated) {
      navigate('/create/app');
    } else {
      navigate('/auth');
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col overflow-hidden relative">
      
      {/* Background Motif 3: Digital Rhythmic Weave intertwined with Motif 1 & 2 */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-[0.03]">
        <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="digital-weave" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              {/* Vertical rhythmic threads */}
              <line x1="20" y1="0" x2="20" y2="100" stroke="url(#weave-grad)" strokeWidth="1" strokeDasharray="4 8" />
              <line x1="40" y1="0" x2="40" y2="100" stroke="url(#weave-grad)" strokeWidth="0.5" strokeDasharray="2 4" />
              <line x1="60" y1="0" x2="60" y2="100" stroke="url(#weave-grad)" strokeWidth="2" strokeDasharray="10 10" />
              <line x1="80" y1="0" x2="80" y2="100" stroke="url(#weave-grad)" strokeWidth="0.5" strokeDasharray="1 3" />
              {/* Horizontal staggered weave */}
              <line x1="0" y1="25" x2="100" y2="25" stroke="#a855f7" strokeWidth="0.5" opacity="0.5" />
              <line x1="0" y1="75" x2="100" y2="75" stroke="#a855f7" strokeWidth="0.5" opacity="0.3" />

              {/* Motif 1 overlay */}
              <path d="M50 0L100 50L50 100L0 50Z" fill="none" stroke="white" strokeWidth="0.2"/>
              <circle cx="50" cy="50" r="2" fill="white" />
            </pattern>
            <linearGradient id="weave-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#digital-weave)" />
        </svg>
        <motion.div 
          animate={{ y: [0, -100, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,#050505_70%)]"
        />
      </div>

      {/* Ambient Orbs (Motif 2) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden hidden md:block opacity-30">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.06, 0.03], x: [0, -50, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 blur-[120px]"
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.02, 0.05, 0.02], y: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] rounded-full bg-gradient-to-r from-orange-500/10 to-red-500/10 blur-[150px]"
        />
      </div>

      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-24 px-6 flex flex-col items-center text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] to-transparent pointer-events-none z-0" />
        
        <motion.div 
          variants={variants.staggerContainer} initial="hidden" animate="show"
          className="relative z-10 max-w-4xl"
        >
          <motion.div variants={variants.fadeInUpSmall} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-purple-400 mb-8">
            <Sparkles className="w-3 h-3" /> NANO BANANA ENGINE ACTIVE
          </motion.div>
          <motion.h1 variants={variants.fadeInUp} className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            The Ultimate <br/> <motion.span 
              initial={{ filter: "brightness(1) blur(2px)" }}
              animate={{ filter: ["brightness(1) blur(2px)", "brightness(1.5) blur(0px)", "brightness(1) blur(2px)"] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-white/60 inline-block"
            >Creative Matrix.</motion.span>
          </motion.h1>
          <motion.p variants={variants.fadeInUp} className="text-lg text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
            A futuristic editor designed for global scale. Generate cinematic images, craft compelling brand copy, and deploy instant layouts using our edge-routed build system.
          </motion.p>
          <motion.div variants={variants.fadeInUp}>
            <button 
              onClick={handleCreateCTA}
              className="h-14 px-10 rounded-full bg-white text-black font-semibold text-lg flex items-center gap-2 mx-auto hover:bg-white/90 hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.1)]"
            >
              Create <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Visual Showcase (Simulated Nano Banana Output) */}
      <section className="px-6 pb-24 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 bg-[#0A0A0A] relative"
        >
          <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 transition-all duration-1000" alt="Generated visual" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <div>
              <div className="text-xs font-mono text-purple-400 mb-2">OUTPUT_01_GLOBAL</div>
              <div className="text-sm text-white/80 max-w-md">"Abstract obsidian topographic structures, glowing purple vectors, cinematic, highly detailed."</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. Tech Stack Marquee */}
      <section className="py-10 border-y border-white/5 bg-white/[0.01] overflow-hidden">
        <div className="flex w-max animate-[marquee_20s_linear_infinite] opacity-30">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-20 px-10">
              {['HUGGING FACE', 'NANO BANANA', 'SUPABASE', 'MOTION', 'EDGE NETWORKS', 'GLOBAL CDN'].map(tech => (
                <span key={tech} className="text-xl font-bold font-mono tracking-widest">{tech}</span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 4. The Arsenal (Features) */}
      <section className="py-32 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">A Sovereign Arsenal</h2>
          <p className="text-white/50">Everything you need to shape digital reality, in one unified interface.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: <ImageIcon />, title: "Image Generation", desc: "Local-first inference bypassing costly API boundaries. Cinematic quality on demand." },
            { icon: <Layers />, title: "Brand Archetypes", desc: "Over 500 pre-configured business profiles to perfectly tune your output." },
            { icon: <Zap />, title: "Instant Export", desc: "Ship your assets immediately. Optimized formats for high-latency environments." }
          ].map((feature, i) => (
            <motion.div 
              key={i} variants={variants.hoverCard} initial="initial" whileHover="hover" whileInView="show" viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-[#0A0A0A] border border-white/5 hover:border-purple-500/30 transition-all shadow-xl cursor-default group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 group-hover:bg-purple-500/10 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-purple-300 transition-colors">{feature.title}</h3>
              <p className="text-white/50 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. Edge Performance Stats */}
      <section className="py-32 px-6 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex-1">
            <h2 className="text-4xl font-bold mb-6">Built for Global Scale</h2>
            <p className="text-white/50 text-lg leading-relaxed mb-8">
              We engineered the Create engine to perform anywhere. With resilient edge routing and adaptive motion fallbacks, your builds degrade gracefully on low-bandwidth connections and soar at 60fps on modern devices.
            </p>
            <div className="space-y-4">
              {[
                { label: "Render Target", value: "60 FPS" },
                { label: "Global Latency", value: "< 50ms" },
                { label: "Accessibility", value: "Motion Safe" }
              ].map(stat => (
                <div key={stat.label} className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-black/40">
                  <span className="text-white/60">{stat.label}</span>
                  <span className="font-mono text-purple-400 font-bold">{stat.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="flex-1 w-full aspect-square md:aspect-auto md:h-[500px] rounded-3xl border border-white/10 bg-[#0A0A0A] p-8 relative overflow-hidden flex items-center justify-center">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.1)_0,transparent_50%)]" />
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="w-64 h-64 border border-purple-500/20 rounded-full flex items-center justify-center"
             >
               <motion.div 
                 animate={{ rotate: -720 }}
                 transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                 className="w-48 h-48 border border-white/10 rounded-full border-dashed"
               />
             </motion.div>
             <Cpu className="absolute text-purple-500 w-12 h-12" />
          </div>
        </div>
      </section>

      {/* 6. Community & Models */}
      <section className="py-32 px-6 max-w-7xl mx-auto text-center">
        <Shield className="w-12 h-12 text-white/20 mx-auto mb-6" />
        <h2 className="text-3xl font-bold mb-4">Secure & Sandboxed</h2>
        <p className="text-white/50 max-w-2xl mx-auto mb-12">
          Your prompts, your assets, your property. Integrated with strict RLS policies, ensuring complete isolation for enterprise deployments.
        </p>
      </section>

      {/* 7. Final CTA */}
      <section className="py-32 px-6 text-center border-t border-white/5 bg-gradient-to-b from-[#0A0A0A] to-black">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
          <h2 className="text-5xl font-bold tracking-tight mb-8">Initialize the Engine.</h2>
          <button 
            onClick={handleCreateCTA}
            className="h-14 px-12 rounded-full bg-purple-600 text-white font-bold text-lg hover:bg-purple-500 hover:scale-105 transition-all shadow-[0_0_30px_rgba(168,85,247,0.3)]"
          >
            Start Creating
          </button>
        </motion.div>
      </section>

    </div>
  );
}
