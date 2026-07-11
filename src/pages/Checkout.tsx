import { motion } from 'motion/react';
import { variants } from '../config/motion';
import { ArrowRight, CreditCard, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Checkout() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-lg mx-auto w-full">
      <motion.div 
        variants={variants.fadeInUp} 
        initial="hidden" 
        animate="show"
        className="p-8 rounded-3xl border border-white/10 bg-[#0E0E0E] shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-yellow-500" />
        
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold tracking-tight">Checkout</h1>
          <div className="flex items-center gap-2 text-xs text-white/40">
            <Lock className="w-3 h-3" /> Secure
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white/5 border border-white/10 mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-white/70">Subscription Plan</span>
            <span className="font-medium">Enterprise Core</span>
          </div>
          <div className="flex justify-between items-center text-xl font-bold">
            <span>Total</span>
            <span>$49/mo</span>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <button className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
            <CreditCard className="w-5 h-5" /> Pay with Paystack
          </button>
          
          <button className="w-full py-4 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center gap-2 text-sm">
             Pay with Kora Pay
          </button>
        </div>

        <p className="text-center text-xs text-white/40">
          By subscribing, you agree to our terms of service and privacy policy. 
          Your payment will be processed securely.
        </p>
      </motion.div>
    </div>
  );
}
