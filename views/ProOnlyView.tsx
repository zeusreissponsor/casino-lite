
import React from 'react';
import { Crown, ArrowRight, ExternalLink } from 'lucide-react';

const ProOnlyView: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4 md:p-8 animate-in fade-in zoom-in duration-500">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8 relative inline-block">
          <div className="absolute inset-0 bg-[#3ddc84] blur-3xl opacity-20 animate-pulse"></div>
          <div className="relative w-24 h-24 md:w-32 md:h-32 bg-[#1a1d23] rounded-[2.5rem] border border-[#3ddc84]/30 flex items-center justify-center text-[#3ddc84] shadow-2xl">
            <Crown size={48} className="md:w-16 md:h-16" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 text-white leading-tight">
          Available on <span className="text-[#3ddc84]">PRO</span> Version
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl font-medium mb-12 max-w-lg mx-auto leading-relaxed">
          Upgrade to the full Javal Casino PRO experience to unlock games, profiles, rewards, and exclusive features.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="https://javal.ge" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#3ddc84] text-black font-black px-10 py-5 rounded-2xl hover:scale-105 transition-all shadow-xl shadow-emerald-500/20 active:scale-95 uppercase tracking-tighter group"
          >
            Visit Javal.ge
            <ExternalLink size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
          
          <button 
            onClick={() => window.history.back()}
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white/5 text-white font-black px-10 py-5 rounded-2xl hover:bg-white/10 transition-colors border border-white/5 uppercase tracking-tighter"
          >
            Go Back
          </button>
        </div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 opacity-40">
           {['Instant Cashouts', 'VIP Rewards', 'Live Support', 'Provably Fair'].map(feature => (
             <div key={feature} className="px-4 py-2 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500">
               {feature}
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default ProOnlyView;
