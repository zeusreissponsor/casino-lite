
import React, { useState, useMemo, useEffect } from 'react';
import GameCard from '../components/GameCard';
import { PROVIDED_GAMES } from '../constants';
import { Search, X } from 'lucide-react';
import { HighlightedText } from '../components/Sidebar';
import { PageId } from '../App';

interface SearchResultsViewProps {
  isLoading: boolean;
  initialQuery: string;
  onNavigate: (page: PageId, extra?: string) => void;
}

const SearchResultsView: React.FC<SearchResultsViewProps> = ({ isLoading, initialQuery, onNavigate }) => {
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const navResults = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return [
      { id: 'home', title: 'Home', icon: '🏠' },
      { id: 'slots', title: 'Slots', icon: '🎰' },
      { id: 'live', title: 'Live Casino', icon: '🎡' },
      { id: 'promotions', title: 'Promotions', icon: '🎁' },
      { id: 'tournaments', title: 'Tournaments', icon: '🏆' },
      { id: 'lotteries', title: 'Lotteries', icon: '🎟️' },
    ].filter(item => item.title.toLowerCase().includes(q));
  }, [query]);

  const gameResults = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return PROVIDED_GAMES.filter(g => 
      g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="p-4 md:p-8 animate-in fade-in duration-500">
      <div className="max-w-[1600px] mx-auto">
        {/* Search Header */}
        <div className="mb-12">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8 text-center md:text-left">
            Explore <span className="text-[#3ddc84]">Games</span>
          </h1>
          
          <div className="relative max-w-2xl group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#3ddc84] transition-colors" size={24} />
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for games, categories, or providers..."
              className="w-full bg-[#1a1d23] border border-white/5 rounded-3xl py-6 pl-16 pr-12 text-lg focus:outline-none focus:ring-4 focus:ring-[#3ddc84]/10 focus:border-[#3ddc84]/30 transition-all text-white font-bold placeholder:text-gray-600 shadow-2xl"
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="absolute right-6 top-1/2 -translate-y-1/2 p-2 hover:bg-white/5 rounded-full text-gray-400 hover:text-white"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>

        {query.trim() ? (
          <div className="space-y-16">
            {/* Nav Results */}
            {navResults.length > 0 && (
              <section className="animate-in fade-in slide-in-from-bottom-5 duration-500">
                <h2 className="text-[11px] font-black uppercase tracking-widest text-gray-500 mb-6 flex items-center gap-3">
                  <div className="w-8 h-[1px] bg-white/10"></div>
                  Related Navigation
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {navResults.map(item => (
                    <button
                      key={item.id}
                      onClick={() => onNavigate(item.id as PageId)}
                      className="bg-[#1a1d23] border border-white/5 rounded-[2rem] p-6 hover:border-[#3ddc84]/30 hover:bg-[#3ddc84]/5 transition-all group flex flex-col items-center text-center shadow-lg"
                    >
                      <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</span>
                      <span className="text-sm font-black uppercase tracking-tighter text-white group-hover:text-[#3ddc84]">
                        <HighlightedText text={item.title} highlight={query} />
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Game Results */}
            <section className="animate-in fade-in slide-in-from-bottom-5 duration-700">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-[11px] font-black uppercase tracking-widest text-gray-500 flex items-center gap-3">
                  <div className="w-8 h-[1px] bg-white/10"></div>
                  Matching Games ({gameResults.length})
                </h2>
              </div>
              
              {gameResults.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                  {gameResults.map((game, i) => (
                    <div key={game.id} className="animate-in fade-in zoom-in" style={{ animationDelay: `${i * 50}ms` }}>
                       <GameCard game={game} onNavigate={onNavigate} />
                       <div className="mt-2 text-center">
                          <span className="text-[10px] font-bold text-[#3ddc84]/60 uppercase tracking-widest">
                             Match found
                          </span>
                       </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-32 text-center bg-[#1a1d23]/30 rounded-[3rem] border border-dashed border-white/5">
                  <div className="text-6xl mb-6 grayscale opacity-50">🕹️</div>
                  <h3 className="text-xl font-black uppercase text-white mb-2">No Games Matching "{query}"</h3>
                  <p className="text-gray-500 max-w-sm mx-auto font-medium">Try checking your spelling or use more general keywords like "Slots" or "Crash".</p>
                </div>
              )}
            </section>
          </div>
        ) : (
          <div className="py-24 text-center">
             <div className="max-w-md mx-auto">
               <div className="w-24 h-24 bg-[#1a1d23] rounded-full flex items-center justify-center text-4xl mx-auto mb-8 border border-white/5">
                 ✨
               </div>
               <h2 className="text-2xl font-black uppercase tracking-tighter mb-4">Start Searching</h2>
               <p className="text-gray-400 font-medium">Type anything to find your favorite games, promotions, or tournaments instantly across our platform.</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResultsView;
