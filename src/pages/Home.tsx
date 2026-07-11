import { motion } from 'motion/react';
import { ArrowRight, Terminal, Zap, Shield, Code, Sparkles, CheckCircle2, Workflow, Globe2, Target, Users2, Cpu } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { variants } from '../config/motion';

export default function Home() {
  const [sliderValue, setSliderValue] = useState(50);

  return (
    <div className="flex flex-col gap-32 pb-32 overflow-hidden relative">
      
      {/* Background Watermark Pattern (Motif 1 & 2 Intertwined: Geometric Textile Vectors & Ambient Terracotta/Gold Orbs) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-[0.02] mix-blend-screen hidden md:block">
        <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="geometric-weave" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M40 0L80 40L40 80L0 40Z" fill="none" stroke="white" strokeWidth="0.5"/>
              <path d="M20 20L60 60M60 20L20 60" stroke="white" strokeWidth="0.5"/>
              <circle cx="40" cy="40" r="3" fill="white" />
              <rect x="38" y="0" width="4" height="4" fill="white" />
              <rect x="38" y="76" width="4" height="4" fill="white" />
              <rect x="0" y="38" width="4" height="4" fill="white" />
              <rect x="76" y="38" width="4" height="4" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#geometric-weave)" />
        </svg>
      </div>
      
      {/* Ambient Orbs (Motif 2) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden hidden md:block">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.08, 0.05], x: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[20%] w-[600px] h-[600px] rounded-full bg-gradient-to-r from-orange-500/20 to-yellow-500/20 blur-[100px]"
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.04, 0.07, 0.04], y: [0, -40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[40%] right-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-r from-purple-500/10 to-red-500/10 blur-[120px]"
        />
      </div>

      {/* Mobile background watermark */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-[0.03] mix-blend-screen block md:hidden">
        <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect width="100%" height="100%" fill="url(#geometric-weave)" />
        </svg>
      </div>

      {/* Section 1: Hyper-Hero */}
      <section className="relative z-10 pt-20 md:pt-32 pb-20 px-6 max-w-7xl mx-auto w-full flex flex-col items-center text-center">
        <motion.div 
          variants={variants.staggerContainer}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          <motion.div variants={variants.fadeInUpSmall} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/70 mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            JUNESTUDIOS v2.0 LIVE
          </motion.div>
          <motion.h1 variants={variants.fadeInUp} className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[1.1]">
            Build The Future.<br/>
            <motion.span 
              initial={{ backgroundPosition: "0% 50%" }}
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/50 to-white bg-[length:200%_auto]"
            >
              Ship With Motion.
            </motion.span>
          </motion.h1>
          <motion.p variants={variants.fadeInUp} className="text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            The master site-map & build matrix. High-conversion, high-impact motion, and instant status for the modern web. Drawing strength from our African roots to engineer tools for global dominance.
          </motion.p>
          <motion.div variants={variants.fadeInUpSmall} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/create" className="h-12 px-8 rounded-full bg-white text-black font-medium flex items-center gap-2 hover:bg-white/90 transition-all hover:scale-105 active:scale-95 w-full sm:w-auto justify-center">
              Enter Create <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/codex" className="h-12 px-8 rounded-full bg-white/5 text-white font-medium flex items-center gap-2 border border-white/10 hover:bg-white/10 transition-all hover:scale-105 active:scale-95 w-full sm:w-auto justify-center">
              Explore Codex
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Section 2: Trust Marquee */}
      <motion.section 
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}
        className="w-full overflow-hidden py-10 border-y border-white/5 bg-white/[0.02]"
      >
        <div className="flex w-max animate-[marquee_20s_linear_infinite]">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-16 px-8">
              {['NEXT.JS', 'VERCEL', 'SUPABASE', 'TAILWIND', 'MOTION', 'HUGGING FACE', 'PAYSTACK', 'JUNE ENGINE'].map((tech) => (
                <span key={tech} className="text-xl font-mono font-bold text-white/20 tracking-widest">
                  {tech}
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.section>

      {/* New Section: Architectural Manifesto */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          variants={variants.staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
        >
          <div>
            <motion.div variants={variants.fadeInUp} className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-6">
              <Workflow />
            </motion.div>
            <motion.h2 variants={variants.fadeInUp} className="text-4xl font-bold tracking-tight mb-6">A Unified System for the African Developer</motion.h2>
            <motion.p variants={variants.fadeInUp} className="text-white/60 mb-8 leading-relaxed">
              We are moving beyond fragmented workflows. JuneStudios provides a single pane of glass for motion design, AI image generation, and scalable edge deployment. Every pixel is optimized for high-latency environments without sacrificing aesthetic power.
            </motion.p>
            <motion.ul variants={variants.fadeInUp} className="space-y-4">
              {['Offline-ready architecture', '500+ Persona Archetypes', 'Integrated Image Generation'].map(item => (
                <li key={item} className="flex items-center gap-3 text-white/80">
                  <CheckCircle2 className="w-5 h-5 text-purple-500" /> {item}
                </li>
              ))}
            </motion.ul>
          </div>
          <motion.div variants={variants.fadeInUp} className="relative">
             <div className="aspect-square rounded-3xl border border-white/10 bg-[#0E0E0E] overflow-hidden relative p-8">
               <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-transparent" />
               <div className="h-full w-full border border-white/5 rounded-2xl bg-black/50 p-6 flex flex-col gap-4">
                  <div className="h-8 w-1/3 bg-white/10 rounded" />
                  <div className="h-4 w-full bg-white/5 rounded" />
                  <div className="h-4 w-5/6 bg-white/5 rounded" />
                  <div className="mt-auto flex justify-end">
                    <div className="h-10 w-32 bg-white/20 rounded-full" />
                  </div>
               </div>
             </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Section 3: The Mandate (Bento Grid) */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">The Mandate</h2>
          <p className="text-white/50 max-w-2xl mx-auto">Core pillars of the Junestudios ecosystem.</p>
        </div>
        <motion.div 
          variants={variants.staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <BentoCard 
            icon={<Terminal />}
            title="Infrastructure"
            desc="Sovereign performance built on bleeding-edge networks, ready for offline capability."
          />
          <BentoCard 
            icon={<Zap />}
            title="Innovation"
            desc="The Build-Test-Deploy loop accelerated by a prompt codex spanning thousands of components."
          />
          <BentoCard 
            icon={<Shield />}
            title="Emancipation"
            desc="Breaking the barriers of entry. Open APIs, inclusive tools, and scalable frameworks."
          />
        </motion.div>
      </section>

      {/* New Section: Capabilities Showcase */}
      <section className="max-w-7xl mx-auto px-6 w-full border-y border-white/10 py-32 bg-white/[0.02]">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Cpu />, title: "June Engine Core", desc: "Local-first AI image generation bypassing costly API boundaries." },
              { icon: <Target />, title: "Business Archetypes", desc: "Over 500 pre-configured profiles tuning your output perfectly." },
              { icon: <Globe2 />, title: "Global CDN", desc: "Edge-routed delivery ensuring milliseconds of latency globally." },
              { icon: <Users2 />, title: "Role Dashboards", desc: "Tailored environments for Creators, Devs, and Business Owners." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                variants={variants.fadeInUpSmall} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex flex-col gap-4 group cursor-default"
              >
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center transition-transform group-hover:scale-110 group-hover:bg-purple-500/20 group-hover:text-purple-400">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold transition-colors group-hover:text-purple-300">{feature.title}</h3>
                <p className="text-sm text-white/50">{feature.desc}</p>
              </motion.div>
            ))}
         </div>
      </section>

      {/* Section 4: Interactive Demo */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={variants.fadeInScale.show.transition}
          className="rounded-3xl border border-white/10 bg-[#0A0A0A] p-8 md:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
          <h2 className="text-3xl font-bold tracking-tight mb-12">Motion vs. Static</h2>
          
          <div className="relative h-64 max-w-2xl mx-auto flex items-center justify-center border border-white/10 rounded-2xl bg-black overflow-hidden group">
            {/* Split Screen Logic */}
            <div className="absolute inset-0 flex">
              <div style={{ width: `${sliderValue}%` }} className="h-full bg-[#111] overflow-hidden relative border-r border-white/20 flex items-center justify-center">
                <div className="w-[600px] absolute flex flex-col items-center gap-4">
                  <div className="w-20 h-20 bg-white/10 rounded-xl" />
                  <div className="w-32 h-4 bg-white/10 rounded" />
                </div>
              </div>
              <div style={{ width: `${100 - sliderValue}%` }} className="h-full bg-black overflow-hidden relative flex items-center justify-center">
                <div className="w-[600px] absolute right-0 flex flex-col items-center gap-4">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="w-20 h-20 border border-white/30 rounded-xl bg-gradient-to-br from-white/10 to-transparent backdrop-blur-md" 
                  />
                  <div className="w-32 h-4 bg-gradient-to-r from-white/20 to-white/5 rounded" />
                </div>
              </div>
            </div>

            {/* Slider */}
            <input 
              type="range" 
              min="0" max="100" 
              value={sliderValue} 
              onChange={(e) => setSliderValue(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
            />
            <div 
              style={{ left: `${sliderValue}%` }}
              className="absolute top-0 bottom-0 w-px bg-white/50 z-0 flex items-center justify-center"
            >
              <div className="w-8 h-8 rounded-full bg-white border-2 border-black flex items-center justify-center -ml-4 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                <div className="flex gap-1">
                  <div className="w-0.5 h-3 bg-black/30 rounded-full" />
                  <div className="w-0.5 h-3 bg-black/30 rounded-full" />
                </div>
              </div>
            </div>
            
            <div className="absolute bottom-4 left-4 text-xs font-mono text-white/40">STATIC</div>
            <div className="absolute bottom-4 right-4 text-xs font-mono text-white/40">MOTION</div>
          </div>
        </motion.div>
      </section>

      {/* Section 5: Codex Teaser */}
      <section className="max-w-5xl mx-auto px-6 w-full">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Top Codex Assets</h2>
          <Link to="/codex" className="text-sm text-white/50 hover:text-white flex items-center gap-1">
            View All 10,000+ <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <motion.div 
          variants={variants.staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col gap-4"
        >
          {[
            { name: "Hyper-Hero Entrance", type: "Motion Token", category: "Hero" },
            { name: "Cinematic Product Shoot", type: "Image Prompt", category: "Brand" },
            { name: "Staggered Bento Grid", type: "Layout Core", category: "Layout" }
          ].map((prompt, i) => (
            <motion.div 
              variants={variants.hoverCard} initial="initial" whileHover="hover"
              key={i} 
              className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/20 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 group-hover:text-white transition-colors">
                  <Code className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-medium text-white mb-1">{prompt.name}</h3>
                  <p className="text-sm text-white/40">{prompt.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono px-2 py-1 rounded-full bg-white/5 text-white/50">{prompt.type}</span>
                <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white transition-colors" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Section 7: Pricing Engine */}
      <section className="max-w-5xl mx-auto px-6 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Scalable Licensing</h2>
          <p className="text-white/50 max-w-2xl mx-auto">Secure, localized payments processed via Paystack.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              name: "Free Network",
              desc: "For individual creators exploring motion.",
              price: "$0",
              features: ['Access to basic codex', 'Standard Create tools', 'Community support'],
              buttonText: "Join Free",
              buttonLink: "/auth",
              isPro: false
            },
            {
              name: "Enterprise Core",
              desc: "For teams and creators shipping high-conversion assets.",
              price: "$49",
              features: ['Unlimited premium image generation', 'Access to 10k+ Codex', 'Global token editing', 'Priority Support'],
              buttonText: "Upgrade via Paystack",
              buttonLink: "/checkout",
              isPro: true
            }
          ].map((tier, i) => (
            <motion.div 
              key={tier.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + (i * 0.1) }}
              className={`p-8 rounded-3xl border relative overflow-hidden group flex flex-col ${tier.isPro ? 'border-white/20 bg-white/[0.02]' : 'border-white/10 bg-[#0A0A0A]'}`}
            >
              {tier.isPro && (
                <>
                  <motion.div 
                    animate={{ opacity: [0.3, 0.6, 0.3] }} 
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent pointer-events-none" 
                  />
                  <div className="absolute top-0 right-8 px-3 py-1 bg-white text-black text-xs font-bold rounded-b-lg">
                    CREATOR / PRO
                  </div>
                </>
              )}
              <h3 className={`text-xl font-medium mb-2 ${tier.isPro ? 'text-white' : ''}`}>{tier.name}</h3>
              <p className="text-white/50 text-sm mb-6">{tier.desc}</p>
              <div className={`text-4xl font-bold mb-8 ${tier.isPro ? 'text-white' : ''}`}>{tier.price}<span className={`text-lg font-normal ${tier.isPro ? 'text-white/50' : 'text-white/30'}`}>/mo</span></div>
              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {tier.features.map(f => (
                  <li key={f} className={`flex items-center gap-2 text-sm ${tier.isPro ? 'text-white/90' : 'text-white/70'}`}>
                    {tier.isPro ? <Sparkles className="w-4 h-4 text-purple-400" /> : <CheckCircle2 className="w-4 h-4 text-white/30" />} {f}
                  </li>
                ))}
              </ul>
              <Link to={tier.buttonLink} className={`w-full py-3 rounded-full transition-colors text-sm font-medium flex items-center justify-center relative z-10 ${tier.isPro ? 'bg-white text-black hover:bg-white/90' : 'border border-white/20 hover:bg-white/5'}`}>
                {tier.buttonText}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
      
      {/* Section 8: Final CTA */}
      <section className="max-w-4xl mx-auto px-6 w-full text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={variants.fadeInUp.show.transition}
          className="p-12 md:p-20 rounded-3xl bg-white text-black flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Ready to scale?</h2>
          <p className="text-black/60 mb-10 max-w-md">Join the network of developers, creators, and business owners building the next web.</p>
          <Link to="/auth" className="h-14 px-8 rounded-full bg-black text-white font-medium flex items-center gap-2 hover:bg-black/90 transition-all hover:scale-105 active:scale-95">
            Initialize Dashboard <ArrowRight className="w-4 h-4" />
          </Link>
          <div className="mt-8 text-xs text-black/40">
            By joining, you agree to our <Link to="/terms" className="underline hover:text-black">Terms & Conditions</Link>.
          </div>
        </motion.div>
      </section>

    </div>
  );
}

function BentoCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      variants={variants.hoverCard} initial="initial" whileHover="hover"
      className="p-8 rounded-3xl border border-white/10 bg-[#0E0E0E] hover:bg-white/[0.03] hover:border-white/20 transition-all col-span-1 flex flex-col items-start shadow-2xl"
    >
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-white">{title}</h3>
      <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}
