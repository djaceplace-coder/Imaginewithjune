import { motion } from 'motion/react';
import { Network, Activity, Users, Database, LayoutDashboard, Code, TrendingUp, Settings, Briefcase, Sparkles, UserCircle2, ArrowRight, Palette, PenTool } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { variants } from '../config/motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const { role: contextRole, login } = useAuth();
  const role = contextRole || 'user'; // Fallback if direct navigated
  const [intent, setIntent] = useState<'code' | 'design' | 'copy'>('design');

  useEffect(() => {
    const savedIntent = localStorage.getItem('junestudios_creation_intent') as 'code' | 'design' | 'copy';
    if (savedIntent) setIntent(savedIntent);
  }, []);

  const intentMessages = {
    code: {
      title: "Ready to deploy some motion?",
      desc: "Your environment is prioritized for UI, Motion components, and layout generation.",
      icon: <Code className="w-8 h-8 text-purple-400" />,
      action: "Open Codex"
    },
    design: {
      title: "Let's build your brand.",
      desc: "Your environment is prioritized for visual assets, product shots, and identity design.",
      icon: <Palette className="w-8 h-8 text-pink-400" />,
      action: "Enter Create"
    },
    copy: {
      title: "Time to write the future.",
      desc: "Your environment is prioritized for copy generation, newsletters, and manifestos.",
      icon: <PenTool className="w-8 h-8 text-yellow-400" />,
      action: "Enter Create"
    }
  };

  const intentData = intentMessages[intent];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pt-20 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <motion.div variants={variants.fadeInUp} initial="hidden" animate="show">
            <h1 className="text-3xl font-bold tracking-tight mb-2">
              {role === 'creator' ? 'Creator Matrix' : role === 'business' ? 'Command Center' : 'User Node'}
            </h1>
            <p className="text-white/50">Personalized environment. Role: <span className="uppercase text-purple-400 font-mono">{role}</span></p>
          </motion.div>
          <div className="flex gap-4">
            <select 
              value={role}
              onChange={(e) => login(e.target.value as any)}
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none"
            >
              <option value="user">Daily User View</option>
              <option value="creator">Creator View</option>
              <option value="business">Business View</option>
              <option value="admin">CEO / Admin View</option>
            </select>
          </div>
        </header>

        {role === 'creator' && (
          <motion.div variants={variants.staggerContainer} initial="hidden" animate="show" className="space-y-8">
            
            {/* Intent specific starter */}
            <motion.div variants={variants.fadeInUp} className="p-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent flex flex-col md:flex-row items-center gap-6 justify-between">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">
                  {intentData.icon}
                </div>
                <div>
                  <h2 className="text-xl font-bold mb-1">{intentData.title}</h2>
                  <p className="text-white/50 text-sm max-w-md">{intentData.desc}</p>
                </div>
              </div>
              <Link 
                to={intent === 'code' ? '/codex' : '/create/app'} 
                className="px-6 py-3 rounded-full bg-white text-black font-medium hover:scale-105 transition-transform flex items-center gap-2 whitespace-nowrap"
              >
                {intentData.action} <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Generated Assets', value: '142', icon: <Sparkles /> },
                { label: 'Saved Prompts', value: '38', icon: <Code /> },
                { label: 'Create API Usage', value: '45%', icon: <Activity /> },
              ].map((stat, i) => (
                <motion.div variants={variants.hoverCard} initial="initial" whileHover="hover" key={i} className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-white/50 text-sm">{stat.label}</div>
                    <div className="text-white/30">{stat.icon}</div>
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                </motion.div>
              ))}
            </div>

            <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h3 className="font-semibold mb-6 flex items-center gap-2"><LayoutDashboard className="w-5 h-5" /> Recent Create Generations</h3>
              <div className="space-y-4">
                {[1, 2].map(i => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center overflow-hidden">
                        <img src={`https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=100&auto=format&fit=crop&${i}`} alt="Asset" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="font-medium">Boutique Skincare Packaging - Var {i}</div>
                        <div className="text-xs text-white/50">Generated via Nano Banana Core</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {role === 'business' && (
          <motion.div variants={variants.staggerContainer} initial="hidden" animate="show" className="space-y-8">
             <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'API Requests', value: '1.2M', trend: '+12%', icon: <Activity /> },
                { label: 'Deployed Nodes', value: '45', trend: '+3', icon: <Network /> },
                { label: 'Active Users', value: '8.4k', trend: '+24%', icon: <Users /> },
                { label: 'Storage Sync', value: '99.9%', trend: 'Healthy', icon: <Database /> },
              ].map((stat, i) => (
                <motion.div variants={variants.hoverCard} initial="initial" whileHover="hover" key={i} className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-white/50 text-sm">{stat.label}</div>
                    <div className="text-white/30">{stat.icon}</div>
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-xs text-green-400">{stat.trend}</div>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
                <h3 className="font-semibold mb-4">System Health</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Core API latency</span>
                    <span className="text-green-400 font-mono">42ms</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Edge Node sync</span>
                    <span className="text-green-400 font-mono">OK</span>
                  </div>
                </div>
              </div>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
                <h3 className="font-semibold mb-4">Quick Actions</h3>
                <div className="flex gap-4">
                  <button className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-sm">Manage API Keys</button>
                  <button className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-sm">View Usage Reports</button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {role === 'user' && (
          <motion.div variants={variants.staggerContainer} initial="hidden" animate="show" className="space-y-8 py-10">
            <motion.div variants={variants.fadeInUp} className="p-10 rounded-3xl border border-white/10 bg-white/[0.02] text-center max-w-2xl mx-auto">
              <UserCircle2 className="w-16 h-16 text-white/20 mx-auto mb-6" />
              <h2 className="text-2xl font-bold mb-4">Welcome to the Matrix</h2>
              <p className="text-white/50 mb-8">
                Explore the Codex to find inspiration, or upgrade to a Creator tier to start generating your own assets.
              </p>
              <div className="flex justify-center gap-4">
                <Link to="/codex" className="px-6 py-3 rounded-full bg-white text-black font-medium hover:scale-105 transition-transform">
                  Explore Codex
                </Link>
                <button className="px-6 py-3 rounded-full bg-white/10 text-white font-medium hover:bg-white/20 transition-colors">
                  Upgrade Tier
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
