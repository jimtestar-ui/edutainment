import React from 'react';

const BentoCard = ({ title, description, className = "", children }: { title: string, description: string, className?: string, children?: React.ReactNode }) => (
  <div className={`bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl relative overflow-hidden group ${className}`}>
    <div className="relative z-10">
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{description}</p>
    </div>
    {children}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  </div>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      <main className="max-w-7xl mx-auto px-6 pt-24 pb-24 relative z-10">
        {/* Navigation */}
        <nav className="flex justify-between items-center mb-24">
          <div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            EDUTAINMENT<span className="text-blue-500">STUDIO</span>
          </div>
          <div className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer backdrop-blur-md">
            Partner Program
          </div>
        </nav>

        {/* Hero Section */}
        <header className="max-w-3xl mb-32">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-widest uppercase mb-8">
            Programmatic Video Engine
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-12">
            WE BUILD <br />
            <span className="bg-gradient-to-r from-blue-500 to-indigo-400 bg-clip-text text-transparent">ASSETS</span> THAT <br />
            ONBOARD USERS.
          </h1>
          <p className="text-xl text-white/50 leading-relaxed mb-12 max-w-xl">
            High-fidelity SaaS EduTainment at the speed of code. We are the invisible video arm for marketing agencies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-10 py-5 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold text-lg shadow-2xl shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
              Book 15-Min Demo
            </button>
            <button className="px-10 py-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-bold text-lg transition-all backdrop-blur-md">
              View Showcase
            </button>
          </div>
        </header>

        {/* Bento Portfolio Section */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[800px]">
          <BentoCard 
            title="SaaS Onboarding" 
            description="Complex workflows translated into cinematic training assets."
            className="md:col-span-8 md:row-span-1"
          >
            <div className="absolute bottom-0 right-0 w-3/4 h-1/2 bg-blue-500/20 rounded-tl-3xl border-t border-l border-white/10" />
          </BentoCard>

          <BentoCard 
            title="Bento Layouts" 
            description="The 2025 standard for scannable data visualization."
            className="md:col-span-4 md:row-span-2 bg-gradient-to-br from-blue-600/20 to-transparent"
          />

          <BentoCard 
            title="Agency White-Label" 
            description="We act as your internal team. You keep the 60% margin."
            className="md:col-span-4 md:row-span-1"
          />

          <BentoCard 
            title="Glassmorphism" 
            description="Depth-driven UI focus for luxury software brands."
            className="md:col-span-8 md:row-span-1"
          >
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white/10 blur-3xl rounded-full" />
          </BentoCard>
        </section>

        {/* Retainer/Pricing Strip */}
        <footer className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-12 text-white/40">
          <div className="flex gap-12 italic tracking-tight text-lg">
            <span>White-Label Ready</span>
            <span>24h Delivery</span>
            <span>Programmatic Scale</span>
          </div>
          <div className="text-right">
            <div className="text-white/20 text-xs uppercase font-bold tracking-widest mb-1">Starting Retainer</div>
            <div className="text-4xl font-black text-white tracking-tighter">$950<span className="text-white/40 text-lg uppercase tracking-normal">/mo</span></div>
          </div>
        </footer>
      </main>
    </div>
  );
}
