
import React from 'react';
import HeroBanners from '../components/HeroBanners';
import GameSection from '../components/GameSection';
import { PROVIDED_GAMES } from '../constants/games';

interface HomeViewProps {
  isLoading: boolean;
  onNavigate: (page: string, extra?: string) => void;
  isLoggedIn: boolean;
}

const HomeView: React.FC<HomeViewProps> = ({ isLoading, onNavigate, isLoggedIn }) => {
  return (
    <div className="p-4 md:p-8 animate-in fade-in duration-500">
      <div className="max-w-[1600px] mx-auto">
        <HeroBanners isLoading={isLoading} onNavigate={onNavigate} />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
           {['Slots', 'Live Dealer', 'Table Games', 'Lottery'].map((title) => (
              <button 
                key={title}
                onClick={() => onNavigate('pro-only')}
                className="bg-[#1a1d23] border border-white/5 p-6 rounded-[1.5rem] text-center hover:border-[#3ddc84]/30 transition-all hover:-translate-y-1"
              >
                <span className="block text-2xl mb-2">{title === 'Slots' ? '🎰' : title === 'Live Dealer' ? '🎡' : title === 'Table Games' ? '🃏' : '🎟️'}</span>
                <span className="text-[11px] font-black uppercase tracking-widest text-white">{title}</span>
              </button>
           ))}
        </div>

        <GameSection title="Popular Picks" icon="🔥" games={PROVIDED_GAMES} isLoading={isLoading} onNavigate={onNavigate} />
        <GameSection title="Recently Added" icon="✨" games={[...PROVIDED_GAMES].reverse()} isLoading={isLoading} onNavigate={onNavigate} />

        {!isLoading && (
          <div className="mt-20 p-8 md:p-12 rounded-[2.5rem] bg-[#1a1d23] border border-white/5 text-center shadow-2xl relative overflow-hidden">
            <h3 className="text-2xl md:text-3xl font-black mb-4 uppercase tracking-tighter text-white">Full Version at Javal.ge</h3>
            <p className="text-gray-400 text-sm mb-8 max-w-lg mx-auto font-medium leading-relaxed">
              Unlock instant withdrawals, higher betting limits, and 24/7 VIP support on our main platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <a 
                href="https://javal.ge" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#3ddc84] text-black font-black px-12 py-5 rounded-2xl hover:scale-105 transition-transform shadow-xl shadow-emerald-500/30 active:scale-95 uppercase tracking-tighter"
              >
                Go Pro Now
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeView;
