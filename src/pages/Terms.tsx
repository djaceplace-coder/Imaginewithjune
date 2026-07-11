import { motion } from 'motion/react';
import { variants } from '../config/motion';

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pt-32 pb-32 px-6">
      <motion.div 
        variants={variants.staggerContainer}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto"
      >
        <motion.h1 variants={variants.fadeInUp} className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
          Terms & Conditions
        </motion.h1>
        <motion.div variants={variants.fadeInUp} className="text-white/60 mb-12 text-sm font-mono">
          Last Updated: {new Date().toLocaleDateString()}
        </motion.div>

        <motion.div variants={variants.fadeInUp} className="space-y-12 text-white/80 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-white">1. Introduction & Acceptable Use</h2>
            <p className="mb-4">
              Welcome to JuneStudios (imaginewithjune). By accessing our platform, you agree to these terms. 
              The Junestudios platform provides tools for motion design, AI image generation, and digital infrastructure management.
            </p>
            <p>
              Acceptable use requires that users do not generate or distribute malicious, illegal, or harmful content. 
              The platform is built with a focus on African digital evolution, maintaining high standards of performance and design.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-white">2. Generated Content Ownership & Licensing</h2>
            <p className="mb-4">
              Content generated via our Create tools (including AI image generation powered by Hugging Face / Google Nano Banana) 
              is licensed to the user for commercial use, subject to the tier of their subscription.
            </p>
            <p>
              JuneStudios retains the right to moderate, review, and remove generated content that violates our Acceptable Use policy. 
              Users own the output of their prompts, but JuneStudios retains rights to the underlying platform infrastructure and prompt taxonomy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-white">3. Payment & Refund Terms</h2>
            <p className="mb-4">
              Payments are processed securely via Paystack or Kora Pay. Subscription fees (e.g., for the Creator Tier or Enterprise Core) 
              are billed monthly or annually.
            </p>
            <p>
              Refunds are evaluated on a case-by-case basis. Due to the computational costs associated with AI generation and edge deployment, 
              standard subscriptions are generally non-refundable once the billing cycle has commenced.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-white">4. Data Handling & Security (Supabase / RLS)</h2>
            <p className="mb-4">
              We employ strict Row Level Security (RLS) policies via Supabase to ensure that user data is isolated. 
              Your persona data, generated assets, and API keys are stored securely.
            </p>
            <p>
              Users are strictly prohibited from attempting to bypass role-based access controls. 
              CEO/Admin endpoints are strictly monitored, and any unauthorized access attempts will result in immediate account termination.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-white">5. Account Roles & Obligations</h2>
            <p className="mb-4">
              <strong>Daily Users:</strong> Granted access to the free Codex and standard dashboard features.<br/>
              <strong>Creators:</strong> Granted access to the Create generation tools, subject to rate limits and subscription terms.<br/>
              <strong>Businesses:</strong> Granted access to scaling tools, team deployment, and extended API quotas.
            </p>
          </section>

        </motion.div>
      </motion.div>
    </div>
  );
}
