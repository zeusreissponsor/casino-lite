
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Trophy, 
  Ticket, 
  Dices,
  Gift,
  CircleDot,
  X,
  Home,
  Play
} from 'lucide-react';
import { User } from '../App';
import { PROVIDED_GAMES } from '../constants/games';

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string, extra?: string) => void;
  isCollapsed: boolean;
  isOpen: boolean;
  onClose: () => void;
  isLoggedIn?: boolean;
  user?: User | null;
}

const SidebarTooltip: React.FC<{ children: React.ReactNode; text: string; enabled: boolean }> = ({ children, text, enabled }) => {
  if (!enabled) return <>{children}</>;
  return (
    <div className="group relative flex items-center w-full">
      {children}
      <div className="absolute left-full ml-4 hidden group-hover:flex items-center z-[100] animate-in fade-in zoom-in duration-200 pointer-events-none">
        <div className="w-2 h-2 bg-[#1a1d23] rotate-45 -mb-1 border-b border-l border-white/10 z-10"></div>
        <div className="bg-[#1a1d23] text-white text-[10px] font-bold px-3 py-2 rounded-lg border border-white/10 whitespace-nowrap shadow-2xl tracking-wider uppercase">
          {text}
        </div>
      </div>
    </div>
  );
};

export const HighlightedText: React.FC<{ text: string; highlight: string }> = ({ text, highlight }) => {
  if (!highlight.trim()) return <span>{text}</span>;
  const regex = new RegExp(`(${highlight})`, 'gi');
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <span key={i} className="text-[#3ddc84] bg-[#3ddc84]/10 rounded-sm">{part}</span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ 
  activePage, 
  onNavigate, 
  isCollapsed, 
  isOpen, 
  onClose,
  isLoggedIn,
  user
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    
    const games = PROVIDED_GAMES.filter(g => g.title.toLowerCase().includes(query)).map(g => ({
      id: g.id,
      title: g.title,
      type: 'game',
      category: g.category,
      action: () => {
        onNavigate('pro-only');
        setSearchQuery('');
      }
    }));

    const navItems = [
      { id: 'home', title: 'Home', type: 'nav', category: 'Navigation', action: () => onNavigate('home') },
      { id: 'slots', title: 'Slots', type: 'nav', category: 'Navigation', action: () => onNavigate('pro-only') },
      { id: 'live', title: 'Live Casino', type: 'nav', category: 'Navigation', action: () => onNavigate('pro-only') },
    ].filter(item => item.title.toLowerCase().includes(query));

    return [...navItems, ...games].slice(0, 8);
  }, [searchQuery, onNavigate]);

  const sidebarClasses = `
    fixed inset-y-0 left-0 z-[70] 
    bg-[#121418] border-r border-white/5 
    flex flex-col transition-all duration-300 ease-in-out
    ${isOpen ? 'translate-x-0 w-[280px]' : '-translate-x-full w-[280px] lg:translate-x-0'}
    ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}
  `;

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[65] lg:hidden animate-in fade-in duration-300" onClick={onClose} />
      )}

      <div className={sidebarClasses}>
        <div className={`flex items-center justify-between p-6 border-b border-white/5 ${isCollapsed ? 'lg:p-4 lg:justify-center' : ''}`}>
          <div className={`flex items-center gap-1 cursor-pointer ${isCollapsed ? 'lg:hidden' : 'flex'}`} onClick={() => onNavigate('home')}>
            <span className="text-xl font-black italic tracking-tighter text-[#3ddc84]">Javal Casino</span>
            <span className="text-xs font-black text-gray-600 bg-white/5 px-2 py-0.5 rounded-md uppercase tracking-tighter ml-1">LITE</span>
          </div>
          <button onClick={onClose} className="p-2 bg-white/5 rounded-xl text-gray-400 lg:hidden"><X size={20} /></button>
          {isCollapsed && (
            <div onClick={() => onNavigate('home')} className="hidden lg:flex items-center justify-center w-10 h-10 bg-[#3ddc84]/10 rounded-xl border border-[#3ddc84]/20 cursor-pointer">
              <span className="text-xl font-black italic text-[#3ddc84]">J</span>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar relative">
          <div className="px-4 mb-6 mt-4 relative z-50">
            {(!isCollapsed || isOpen) ? (
              <div className="relative group">
                <Search className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${searchQuery ? 'text-[#3ddc84]' : 'text-gray-500'}`} size={18} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Quick search..." 
                  className="w-full bg-[#1a1d23] border border-white/5 rounded-2xl py-3.5 pl-12 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#3ddc84]/20 transition-all text-white font-bold" 
                />
                {searchQuery && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1d23] border border-white/10 rounded-[1.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                    <div className="p-2 space-y-1">
                      {searchResults.length > 0 ? (
                        searchResults.map((result, idx) => (
                          <button
                            key={`${result.id}-${idx}`}
                            onClick={() => {
                              result.action();
                              setSearchQuery('');
                            }}
                            className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-left transition-all group"
                          >
                            <div className="flex flex-col">
                              <span className="text-[13px] font-bold text-white group-hover:text-[#3ddc84] transition-colors">
                                <HighlightedText text={result.title} highlight={searchQuery} />
                              </span>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                              <Play size={14} className="text-[#3ddc84]" />
                            </div>
                          </button>
                        ))
                      ) : (
                        <div className="p-8 text-center">
                          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">No results</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <SidebarTooltip text="Search" enabled={isCollapsed}>
                <button className="w-full aspect-square flex items-center justify-center bg-[#1a1d23] rounded-2xl text-gray-500 hover:text-[#3ddc84] transition-all border border-white/5">
                  <Search size={20} />
                </button>
              </SidebarTooltip>
            )}
          </div>

          <nav className="px-3 space-y-1.5 pb-6">
            <NavItem 
              active={activePage === 'home'} 
              onClick={() => onNavigate('home')} 
              icon={<Home size={20} />} 
              label="Home" 
              isCollapsed={isCollapsed} 
              searchQuery={searchQuery}
            />
            
            <NavItem active={activePage === 'slots'} onClick={() => onNavigate('pro-only')} icon={<CircleDot size={20} />} label="Slots" isCollapsed={isCollapsed} searchQuery={searchQuery} />
            <NavItem active={activePage === 'live'} onClick={() => onNavigate('pro-only')} icon={<Dices size={20} />} label="Live Casino" isCollapsed={isCollapsed} searchQuery={searchQuery} />
            <NavItem active={activePage === 'promotions'} onClick={() => onNavigate('pro-only')} icon={<Gift size={20} />} label="Promotions" isCollapsed={isCollapsed} searchQuery={searchQuery} />
            <NavItem active={activePage === 'tournaments'} onClick={() => onNavigate('pro-only')} icon={<Trophy size={20} />} label="Tournaments" isCollapsed={isCollapsed} searchQuery={searchQuery} />
            <NavItem active={activePage === 'lotteries'} onClick={() => onNavigate('pro-only')} icon={<Ticket size={20} />} label="Lotteries" isCollapsed={isCollapsed} searchQuery={searchQuery} />
          </nav>
        </div>
      </div>
    </>
  );
};

const NavItem: React.FC<{ active?: boolean; icon: React.ReactNode; label: string; isCollapsed: boolean; onClick: () => void; searchQuery?: string }> = ({ active, icon, label, isCollapsed, onClick, searchQuery = '' }) => (
  <SidebarTooltip text={label} enabled={isCollapsed}>
    <button onClick={onClick} className={`flex items-center gap-4 p-3.5 rounded-2xl w-full transition-all group ${active ? 'bg-[#3ddc84]/5 text-[#3ddc84]' : 'text-gray-400 hover:text-white hover:bg-white/5'} ${isCollapsed ? 'justify-center' : ''}`}>
      <div className="group-hover:scale-110 transition-transform flex-shrink-0">{icon}</div>
      {!isCollapsed && (
        <span className="text-[13px] font-black uppercase tracking-tighter truncate">
          <HighlightedText text={label} highlight={searchQuery} />
        </span>
      )}
    </button>
  </SidebarTooltip>
);

export default Sidebar;
