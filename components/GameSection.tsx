
import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import GameCard from './GameCard';
import { Game } from '../types';

interface GameSectionProps {
  title: string;
  icon: string;
  games: Game[];
  isLoading?: boolean;
  onNavigate?: (page: string, extra?: string) => void;
}

const GameSection: React.FC<GameSectionProps> = ({ title, icon, games, isLoading, onNavigate }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.8;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="text-xl p-2 bg-[#1a1d23] rounded-xl border border-white/5">{icon}</span>
          <h2 className="text-sm font-extrabold text-white uppercase tracking-tight">{title}</h2>
        </div>
        
        <div className="flex gap-1">
          <button 
            onClick={() => scroll('left')}
            className="p-2 bg-[#1a1d23] text-gray-500 hover:text-white rounded-xl border border-white/5 transition-all active:scale-95"
          >
            <ChevronLeft size={18} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="p-2 bg-[#1a1d23] text-gray-500 hover:text-white rounded-xl border border-white/5 transition-all active:scale-95"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      
      <div 
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-4"
      >
        {isLoading 
          ? Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="w-[140px] sm:w-[170px] flex-shrink-0">
                <GameCard skeleton={true} />
              </div>
            ))
          : games.map((game) => (
                <div key={game.id} className="w-[140px] sm:w-[170px] flex-shrink-0 animate-in fade-in zoom-in duration-300">
                  <GameCard game={game} onNavigate={onNavigate} />
                </div>
              ))
        }
      </div>
    </div>
  );
};

export default GameSection;
