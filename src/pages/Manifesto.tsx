import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Manifesto() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const pathLength = useTransform(scrollYProgress, [0.1, 0.8], [0, 1]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white overflow-hidden pb-32">
      {/* Section 1: The Vision */}
      <section className="min-h-[80vh] flex items-center justify-center px-6 max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
            The New Era of<br/>
            <span className="text-white/40">Digital Sovereignty.</span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed">
            Drawing from deep African roots to architect a limitless, global-scale future. We are replacing fragmented workflows with a unified build matrix designed to dominate international markets.
          </p>
        </motion.div>
      </section>

      {/* Section 2: The Timeline */}
      <section ref={containerRef} className="relative max-w-3xl mx-auto px-6 py-32">
        <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-px bg-white/10">
          <motion.div 
            className="absolute top-0 w-full bg-white origin-top"
            style={{ height: '100%', scaleY: pathLength }}
          />
        </div>

        <div className="space-y-32">
          {[
            { year: "Phase I", title: "The Foundation", desc: "Establishing the core infrastructure and the Master Build Matrix." },
            { year: "Phase II", title: "The Codex", desc: "Opening the repository of high-conversion motion patterns." },
            { year: "Phase III", title: "The Network", desc: "Connecting Creators, Developers, and Businesses in a singular dashboard." }
          ].map((item, i) => (
            <div key={i} className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-8 h-8 rounded-full bg-black border border-white z-10 flex-shrink-0" />
              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex-1 ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}
              >
                <div className="text-sm font-mono text-white/40 mb-2">{item.year}</div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-white/50">{item.desc}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: The Pillars */}
      <section className="max-w-6xl mx-auto px-6 py-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Sovereignty", desc: "Owning your infrastructure and your deployment pipeline." },
            { title: "Performance", desc: "Edge-first rendering with optimized visual motion." },
            { title: "Access", desc: "Removing the gatekeepers of premium design." }
          ].map((pillar, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-10 rounded-3xl border border-white/10 bg-white/[0.02]"
            >
              <div className="text-4xl font-mono text-white/20 mb-6">0{i+1}</div>
              <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>
              <p className="text-white/50">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
