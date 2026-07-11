import { motion } from 'motion/react';
import { variants } from '../config/motion';
import { ArrowRight, UserCircle2, Briefcase, Sparkles, Code, Palette, PenTool } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

export default function Auth() {
  const [step, setStep] = useState(1);
  const [authType, setAuthType] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'user' | 'creator' | 'business'>('creator');
  const [creationIntent, setCreationIntent] = useState<'code' | 'design' | 'copy'>('design');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate();
  const { login } = useAuth(); // kept for backward compatibility if needed, or we just rely on Supabase session

  const handleAuth = async () => {
    setLoading(true);
    setError(null);
    try {
      if (authType === 'signin') {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
        
        // Fetch profile to get role
        if (data.user) {
          const { data: profile } = await supabase.from('profiles').select('role, intent').eq('id', data.user.id).single();
          login((profile?.role as any) || 'creator');
        }
        navigate('/dashboard');
      } else {
        const { error: signUpError } = await supabase.auth.signUp({ email, password });
        if (signUpError) throw signUpError;
        setStep(2); // move to intent
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Update public.profiles
        const { error: updateError } = await supabase
          .from('profiles')
          .update({ role: selectedRole, intent: creationIntent })
          .eq('id', user.id);
          
        if (updateError) throw updateError;
      }
      
      localStorage.setItem('junestudios_creation_intent', creationIntent);
      login(selectedRole);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center p-6">
      <motion.div 
        variants={variants.fadeInScale}
        initial="hidden"
        animate="show"
        className="w-full max-w-md p-8 rounded-3xl border border-white/10 bg-[#0E0E0E] shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
          <motion.div 
            className="h-full bg-purple-500"
            initial={{ width: '0%' }}
            animate={{ width: `${(step / (authType === 'signup' ? 3 : 1)) * 100}%` }}
          />
        </div>

        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-2xl font-bold mb-2 tracking-tight">
              {authType === 'signin' ? 'Welcome back' : 'Join the Network'}
            </h2>
            <p className="text-white/50 text-sm mb-6">
              {authType === 'signin' ? 'Enter your credentials to continue.' : 'Create an account to access the matrix.'}
            </p>

            {error && <div className="bg-red-500/10 text-red-500 text-sm p-3 rounded-xl mb-6">{error}</div>}

            <div className="space-y-4 mb-8">
              <input 
                type="text" 
                placeholder="Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30"
              />
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30"
              />
            </div>

            <button 
              onClick={handleAuth}
              disabled={loading}
              className="w-full py-3 rounded-xl bg-white text-black font-medium hover:bg-white/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Processing...' : (authType === 'signin' ? 'Sign In' : 'Continue')} <ArrowRight className="w-4 h-4" />
            </button>

            <div className="mt-6 text-center text-sm text-white/50">
              {authType === 'signin' ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => { setAuthType(authType === 'signin' ? 'signup' : 'signin'); setStep(1); setError(null); }}
                className="text-white hover:underline font-medium"
              >
                {authType === 'signin' ? 'Sign up' : 'Sign in'}
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && authType === 'signup' && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-2xl font-bold mb-2 tracking-tight">Your Intent</h2>
            <p className="text-white/50 text-sm mb-8">
              How will you use JuneStudios? We will configure your dashboard.
            </p>

            <div className="space-y-3 mb-8">
              {[
                { id: 'user', icon: <UserCircle2 className="w-5 h-5"/>, label: 'Daily User', desc: 'Explore and save prompts.' },
                { id: 'creator', icon: <Sparkles className="w-5 h-5"/>, label: 'Creator', desc: 'Generate assets & mint prompts.' },
                { id: 'business', icon: <Briefcase className="w-5 h-5"/>, label: 'Business Owner', desc: 'Build and deploy branded nodes.' },
              ].map(role => (
                <button 
                  key={role.id} 
                  onClick={() => setSelectedRole(role.id as any)}
                  className={`w-full p-4 rounded-xl border transition-colors flex items-center gap-4 text-left ${selectedRole === role.id ? 'border-purple-500 bg-purple-500/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                >
                  <div className={selectedRole === role.id ? 'text-purple-400' : 'text-white/70'}>{role.icon}</div>
                  <div>
                    <div className="font-medium text-sm">{role.label}</div>
                    <div className="text-xs text-white/40">{role.desc}</div>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setStep(3)}
                className="flex-1 py-3 rounded-xl bg-white text-black font-medium hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
              >
                Next Step <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && authType === 'signup' && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-2xl font-bold mb-2 tracking-tight">What to Create?</h2>
            <p className="text-white/50 text-sm mb-6">
              What do you want to build first? We'll prioritize these tools.
            </p>

            {error && <div className="bg-red-500/10 text-red-500 text-sm p-3 rounded-xl mb-6">{error}</div>}

            <div className="space-y-3 mb-8">
              {[
                { id: 'design', icon: <Palette className="w-5 h-5"/>, label: 'Brand & Visuals', desc: 'Generate logos, packaging, and product shots.' },
                { id: 'copy', icon: <PenTool className="w-5 h-5"/>, label: 'Content & Copy', desc: 'Write emails, manifestos, and social drops.' },
                { id: 'code', icon: <Code className="w-5 h-5"/>, label: 'Motion & UI', desc: 'Deploy animated React components.' },
              ].map(intent => (
                <button 
                  key={intent.id} 
                  onClick={() => setCreationIntent(intent.id as any)}
                  className={`w-full p-4 rounded-xl border transition-colors flex items-center gap-4 text-left ${creationIntent === intent.id ? 'border-purple-500 bg-purple-500/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                >
                  <div className={creationIntent === intent.id ? 'text-purple-400' : 'text-white/70'}>{intent.icon}</div>
                  <div>
                    <div className="font-medium text-sm">{intent.label}</div>
                    <div className="text-xs text-white/40">{intent.desc}</div>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setStep(2)}
                className="px-4 py-3 rounded-xl border border-white/10 text-white/50 hover:text-white transition-colors"
              >
                Back
              </button>
              <button 
                onClick={handleComplete}
                disabled={loading}
                className="flex-1 py-3 rounded-xl bg-white text-black font-medium hover:bg-white/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Complete Setup'} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
