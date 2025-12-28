
import React, { useState } from 'react';
import { Info, Play } from 'lucide-react';
import { Game } from '../types';

interface GameCardProps {
  game?: Game;
  skeleton?: boolean;
  onNavigate?: (page: string, extra?: string) => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, skeleton, onNavigate }) => {
  const [imgError, setImgError] = useState(false);

  const shouldShowPlaceholder = !game?.image || imgError;

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onNavigate) {
      onNavigate('pro-only');
    }
  };

  if (skeleton) {
    return (
      <div className="group relative animate-pulse">
        <div className="relative aspect-[3/4.2] rounded-2xl overflow-hidden bg-[#1a1d23] border border-white/5">
           <div className="w-full h-full bg-white/5"></div>
        </div>
        <div className="mt-3 flex items-center justify-between px-1">
          <div className="flex flex-col gap-2">
            <div className="w-20 h-3 bg-white/10 rounded"></div>
            <div className="w-12 h-2 bg-white/5 rounded"></div>
          </div>
          <div className="w-6 h-6 bg-white/5 rounded-lg"></div>
        </div>
      </div>
    );
  }

  if (!game) return null;

  return (
    <div 
      className="group relative"
      onClick={handlePlayClick}
    >
      <div className="relative aspect-[3/4.2] rounded-2xl overflow-hidden bg-[#1a1d23] border border-white/5 cursor-pointer shadow-lg hover:shadow-emerald-500/10 transition-all duration-300">
        {!shouldShowPlaceholder ? (
          <img 
            src={game.image} 
            alt={game.title} 
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:blur-md group-hover:opacity-30"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#252830] to-[#121418] relative overflow-hidden group">
             <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,#3ddc84_0%,transparent_70%)] group-hover:opacity-20 transition-opacity"></div>
             
             {/* Main Content */}
             <div className="z-10 flex flex-col items-center transition-all duration-500 group-hover:scale-90 group-hover:opacity-0 group-hover:blur-2xl">
               <div className="w-16 h-16 bg-[#3ddc84]/10 rounded-2xl flex items-center justify-center text-3xl mb-4 border border-[#3ddc84]/20 shadow-inner">
                {game.category === 'Table Games' ? '🃏' : 
                 game.category === 'Crash Games' ? '🚀' : '🎰'}
               </div>
               <span className="text-[10px] font-black text-gray-200 uppercase tracking-[0.15em] leading-tight max-w-[90%] drop-shadow-lg">
                {game.title}
               </span>
             </div>
          </div>
        )}

        <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-md px-2 py-1 rounded-lg text-[7px] font-black text-white uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 z-20 pointer-events-none">
          <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></div>
          {game.title.includes('Rush') || game.title.includes('Starlight') ? 'Pragmatic Play' : 'Javal Exclusive PRO'}
        </div>
        
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center z-50 pointer-events-none">
          <div className="relative transform scale-50 group-hover:scale-100 transition-all duration-500 ease-out">
            <div className="absolute inset-0 bg-[#3ddc84] blur-3xl opacity-40 group-hover:opacity-70 animate-pulse"></div>
            <div className="relative bg-[#3ddc84] text-black w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(61,220,132,0.9)] border-[5px] border-white/30 transform group-active:scale-90 transition-transform">
              <Play size={36} fill="currentColor" className="ml-2" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-3 flex items-center justify-between px-1">
        <div className="flex flex-col">
          <h3 className="text-[11px] font-bold text-white group-hover:text-[#3ddc84] transition-colors truncate max-w-[120px]">
            {game.title}
          </h3>
          <span className="text-[8px] text-gray-500 font-bold uppercase tracking-widest">
            {game.category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
