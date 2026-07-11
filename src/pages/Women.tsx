import { motion } from 'motion/react';
import { ArrowRight, Flower2, Heart, Sparkles, Sprout, Image as ImageIcon, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { variants } from '../config/motion';

export default function Women() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleCreateCTA = () => {
    if (isAuthenticated) {
      navigate('/create/app');
    } else {
      navigate('/create');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF5F7] text-gray-900 pb-32 overflow-hidden selection:bg-purple-200 relative">
      
      {/* Background organic shapes (Motif 2: Terracotta & Gold Ambient Orbs with Grain) and Motif 1 Intertwined */}
      <div className="absolute top-0 left-0 w-full h-[800px] md:h-[1200px] overflow-hidden pointer-events-none z-0">
        
        {/* Geometric Textile Vectors (Motif 1) */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] mix-blend-screen hidden md:block">
          <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="geometric-weave-light" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M40 0L80 40L40 80L0 40Z" fill="none" stroke="#A06056" strokeWidth="0.5"/>
                <path d="M20 20L60 60M60 20L20 60" stroke="#A06056" strokeWidth="0.5"/>
                <circle cx="40" cy="40" r="3" fill="#A06056" />
                <rect x="38" y="0" width="4" height="4" fill="#A06056" />
                <rect x="38" y="76" width="4" height="4" fill="#A06056" />
                <rect x="0" y="38" width="4" height="4" fill="#A06056" />
                <rect x="76" y="38" width="4" height="4" fill="#A06056" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#geometric-weave-light)" />
          </svg>
        </div>

        {/* Grain overlay for tactile earth feel */}
        <svg className="absolute inset-0 w-full h-full opacity-40 mix-blend-overlay pointer-events-none z-10" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch"/>
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)"/>
        </svg>

        {/* Ambient Terracotta / Earth-toned orbs */}
        <motion.div 
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -right-[20%] md:-right-[10%] w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full bg-gradient-to-tr from-[#C86B5E]/20 to-[#D4A373]/30 blur-3xl md:blur-[100px]"
        />
        <motion.div 
          animate={{ rotate: -360, scale: [1, 1.2, 1] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] -left-[20%] md:-left-[10%] w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full bg-gradient-to-br from-[#A06056]/15 to-[#E8C39E]/20 blur-3xl md:blur-[100px]"
        />
      </div>

      {/* Section 1: The Welcome */}
      <section className="relative z-10 pt-20 md:pt-32 pb-20 px-6 max-w-5xl mx-auto text-center flex flex-col items-center">
        <motion.div
          animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mb-8"
        >
          <Sparkles className="w-8 h-8 text-purple-400" />
        </motion.div>
        
        <motion.h1 
          variants={variants.fadeInUp} initial="hidden" animate="show"
          className="text-5xl md:text-7xl font-serif font-medium tracking-tight mb-6 text-[#2D242B]"
        >
          Elegant. Powerful. <br />
          <motion.span 
            initial={{ opacity: 0.5, filter: "blur(4px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 2, delay: 0.5 }}
            className="italic text-purple-600/80"
          >Unstoppable.</motion.span>
        </motion.h1>
        <motion.p 
          variants={variants.fadeInUp} initial="hidden" animate="show" transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-gray-500 max-w-2xl font-light leading-relaxed mb-10"
        >
          The Junestudios Women's Growth Hub is a dedicated space for women-led ventures. 
          Soft-tech infrastructure meets automated, high-conversion branding.
        </motion.p>
      </section>

      {/* New Section: Automated Brand Create */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-24 border-y border-[#EAE0E5] bg-white/30 backdrop-blur-sm rounded-3xl mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-serif mb-6 text-[#2D242B]">Instant Brand Tooling</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Skip the complex image editors. Our Nano Banana-powered Create platform generates cinematic product photos and professional headshots in seconds. Designed specifically to elevate women-led e-commerce and personal brands.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-[#2D242B]">Product Photography</h4>
                  <p className="text-sm text-gray-500">Upload a raw product image; we generate lifestyle backgrounds.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-[#2D242B]">Founder Headshots</h4>
                  <p className="text-sm text-gray-500">Transform casual selfies into professional editorial portraits.</p>
                </div>
              </div>
            </div>
            <button 
              onClick={handleCreateCTA}
              className="mt-8 px-8 py-3 rounded-full bg-purple-600 text-white font-medium hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/20"
            >
              Open Brand Create
            </button>
          </div>
          <div className="relative">
             <div className="w-full aspect-[4/5] rounded-[2rem] bg-white border border-[#EAE0E5] shadow-xl overflow-hidden p-2">
               <div className="w-full h-full bg-gradient-to-br from-purple-50 to-pink-50 rounded-[1.5rem] overflow-hidden relative">
                 <div className="absolute inset-0 flex items-center justify-center">
                   <img src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover mix-blend-multiply opacity-80" alt="Sample" />
                 </div>
                 <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-white">
                   <p className="text-xs font-mono text-purple-600 mb-1">PROMPT ACTIVE</p>
                   <p className="text-sm font-medium">"Soft pastel lighting, minimalist frosted glass, morning sunlight"</p>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Section 2: The Growth Garden */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif mb-4 text-[#2D242B]">The Growth Garden</h2>
          <p className="text-gray-500">Milestones of digital emancipation.</p>
        </div>
        
        <motion.div variants={variants.staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { icon: <Sprout />, title: "Seed", desc: "Initialize your vision with our curated templates." },
            { icon: <Flower2 />, title: "Sprout", desc: "Build your brand identity and launch your node." },
            { icon: <Heart />, title: "Bloom", desc: "Engage your community and monetize your craft." },
            { icon: <Sparkles />, title: "Flourish", desc: "Scale into the Master Network." }
          ].map((stage, i) => (
            <motion.div 
              key={i}
              variants={variants.hoverCard} initial="initial" whileHover="hover"
              className="bg-white/60 backdrop-blur-md border border-[#EAE0E5] p-8 rounded-[2rem] flex flex-col items-center text-center shadow-sm cursor-default"
            >
              <div className="w-14 h-14 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mb-6">
                {stage.icon}
              </div>
              <h3 className="font-medium text-lg mb-2 text-[#2D242B]">{stage.title}</h3>
              <p className="text-sm text-gray-500">{stage.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Section 3: Mentor Circles */}
      <section className="relative z-10 py-24 bg-white/40 border-y border-[#EAE0E5] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif mb-4 text-[#2D242B]">Mentor Circles</h2>
            <p className="text-gray-500">Learn from women who have paved the way.</p>
          </div>
          
          <div className="flex justify-center">
            <div className="relative w-full max-w-3xl aspect-square md:aspect-video rounded-[3rem] border border-[#EAE0E5] bg-white/50 backdrop-blur-sm overflow-hidden flex items-center justify-center">
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-0 flex items-center justify-center"
               >
                 {[0, 72, 144, 216, 288].map((deg, i) => (
                   <div 
                     key={i} 
                     className="absolute w-20 h-20 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 border-2 border-white shadow-lg flex items-center justify-center"
                     style={{
                       transform: `rotate(${deg}deg) translateY(-140px) rotate(-${deg}deg)`,
                     }}
                   >
                     <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=woman${i}`} alt="Avatar" className="w-12 h-12 rounded-full opacity-80" />
                   </div>
                 ))}
               </motion.div>
               <div className="text-center z-10 p-6 bg-white/80 backdrop-blur-md rounded-2xl border border-purple-100 shadow-sm">
                 <h3 className="font-serif text-xl mb-1 text-purple-900">Join a Circle</h3>
                 <p className="text-sm text-gray-500 mb-4">Connect and grow.</p>
                 <button className="px-6 py-2 bg-purple-600 text-white rounded-full text-sm hover:bg-purple-700 transition-colors">
                   Explore
                 </button>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Dedicated Templates */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-serif mb-4 text-[#2D242B]">Dedicated Presets</h2>
            <p className="text-gray-500">Motion templates crafted for elegance.</p>
          </div>
          <button className="mt-4 md:mt-0 flex items-center gap-2 text-purple-600 hover:text-purple-800 transition-colors font-medium">
            View Codex <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <motion.div variants={variants.staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { name: "The Editorial Flow", style: "from-[#FDFBFB] to-[#EBEDEE]" },
            { name: "Champagne Reveal", style: "from-[#FDFBFB] to-[#F3E7E9]" }
          ].map((tpl, i) => (
            <motion.div variants={variants.fadeInUpSmall} key={i} className="group cursor-pointer">
              <div className={`w-full aspect-[4/3] rounded-[2rem] bg-gradient-to-br ${tpl.style} mb-6 border border-[#EAE0E5] shadow-sm relative overflow-hidden transition-transform duration-500 group-hover:scale-[1.03] group-hover:shadow-xl`}>
                 <div className="absolute inset-0 flex items-center justify-center opacity-50">
                   <motion.div 
                     whileHover={{ rotate: 180, scale: 1.2 }} transition={{ duration: 1, ease: "easeOut" }}
                     className="w-32 h-40 border border-[#2D242B]/10 rounded-full" 
                   />
                 </div>
              </div>
              <h3 className="font-medium text-lg text-[#2D242B] group-hover:text-purple-600 transition-colors">{tpl.name}</h3>
              <p className="text-sm text-gray-500">Motion Preset</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
      
    </div>
  );
}
