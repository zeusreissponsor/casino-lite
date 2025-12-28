
import React from 'react';
import { BANNERS } from '../constants/promotions';

interface HeroBannersProps {
  isLoading?: boolean;
  onNavigate?: (page: string) => void;
}

const HeroBanners: React.FC<HeroBannersProps> = ({ isLoading, onNavigate }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-[2.5rem] aspect-[1.3/1] bg-[#1a1d23] border border-white/5 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
      {BANNERS.map((banner) => (
        <div 
          key={banner.id} 
          onClick={() => onNavigate?.('pro-only')}
          className="relative group bg-[#16191d] rounded-[2.5rem] p-8 md:p-10 flex flex-col border border-white/5 hover:border-[#3ddc84]/20 transition-all duration-500 cursor-pointer shadow-2xl overflow-hidden"
        >
          <div className={`absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br ${banner.color} opacity-[0.03] blur-[100px] group-hover:opacity-[0.08] transition-opacity`}></div>
          
          <div className="relative z-10 h-full flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3ddc84] animate-pulse"></span>
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">
                {banner.title}
              </span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3 tracking-tighter leading-tight">
              {banner.subtitle}
            </h2>
            
            <p className="text-[12px] text-gray-400 font-medium leading-relaxed mb-8 max-w-[90%]">
              {banner.description}
            </p>
            
            <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
              <button className="bg-white/5 text-white group-hover:bg-[#3ddc84] group-hover:text-black text-[11px] font-black px-8 py-3.5 rounded-2xl transition-all uppercase tracking-widest border border-white/10 group-hover:border-transparent group-hover:shadow-[0_0_30px_rgba(61,220,132,0.2)]">
                {banner.buttonText}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HeroBanners;
