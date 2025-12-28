
import React, { useState } from 'react';
import { Menu, Wallet, ChevronDown, User, LogOut, Award, Settings } from 'lucide-react';
import { User as UserType } from '../App';
import { NAV_TABS } from '../constants/navigation';

interface NavbarProps {
  onToggleSidebar: () => void;
  onToggleMobileMenu: () => void;
  onAuth: (type: 'login' | 'signup') => void;
  onNavigate: (page: string) => void;
  isSidebarCollapsed: boolean;
  activePage: string;
  isLoggedIn: boolean;
  user: UserType | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onToggleSidebar, 
  onToggleMobileMenu, 
  onAuth, 
  onNavigate, 
  isSidebarCollapsed, 
  activePage,
  isLoggedIn,
  user,
  onLogout
}) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <header className="h-16 md:h-20 border-b border-white/5 bg-[#0f1115]/80 backdrop-blur-xl flex items-center px-3 md:px-8 sticky top-0 z-[60]">
      <div className="flex items-center gap-3 md:gap-6">
        <button onClick={onToggleMobileMenu} className="p-2 hover:bg-white/5 rounded-xl transition-colors lg:hidden">
          <Menu size={22} className="text-gray-400" />
        </button>
        
        <button onClick={onToggleSidebar} className="p-2.5 hover:bg-white/5 rounded-xl transition-colors hidden lg:block">
          <Menu size={22} className="text-gray-400" />
        </button>

        <nav className="hidden xl:flex items-center gap-1.5 ml-4 bg-black/20 p-1.5 rounded-[1.25rem] border border-white/5 backdrop-blur-md">
          {NAV_TABS.map((tab) => (
            <NavTab 
              key={tab.id}
              active={tab.id === 'casino' && activePage === 'home'} 
              label={tab.label} 
              icon={tab.icon} 
              onClick={() => onNavigate(tab.id === 'casino' ? 'home' : 'pro-only')} 
            />
          ))}
        </nav>
      </div>

      <div className="ml-auto flex items-center gap-1.5 md:gap-4">
        {isLoggedIn && user ? (
          <div className="flex items-center gap-1.5 md:gap-4 animate-in fade-in slide-in-from-right-10 duration-500">
            <div className="flex items-center bg-[#1a1d23] p-1 rounded-xl md:rounded-2xl border border-white/5">
              <div className="flex flex-col px-2 md:px-4 py-0.5 md:py-1">
                <span className="text-[8px] md:text-[10px] font-black text-gray-500 uppercase tracking-tighter leading-none">Balance</span>
                <span className="text-[11px] md:text-[13px] font-black text-white">{user.balance} {user.activeWalletCurrency}</span>
              </div>
              <button onClick={() => onNavigate('pro-only')} className="bg-[#3ddc84] text-black px-2 md:px-4 py-1.5 md:py-2.5 rounded-lg md:rounded-xl flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-emerald-500/10 active:scale-95">
                <Wallet size={14} className="md:w-4 md:h-4" />
                <span className="text-[9px] md:text-[11px] font-black uppercase tracking-tighter">Deposit</span>
              </button>
            </div>

            <div className="relative">
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 bg-[#1a1d23] p-1 md:p-1.5 pr-2 md:pr-3 rounded-xl md:rounded-2xl border border-white/5 hover:border-white/10 transition-all group"
              >
                <div className="relative w-8 h-8 md:w-9 md:h-9 rounded-lg md:rounded-xl overflow-hidden border border-white/10">
                  <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <ChevronDown size={12} className={`text-gray-500 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isUserMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsUserMenuOpen(false)}></div>
                  <div className="absolute top-full right-0 mt-2 w-56 bg-[#1a1d23] border border-white/10 rounded-[1.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 z-20">
                    <div className="p-2 space-y-1">
                      <UserMenuItem icon={<User size={16} />} label="Pro Profile" onClick={() => onNavigate('pro-only')} />
                      <UserMenuItem icon={<Award size={16} />} label="Pro Rewards" onClick={() => onNavigate('pro-only')} />
                      <UserMenuItem icon={<Settings size={16} />} label="Pro Settings" onClick={() => onNavigate('pro-only')} />
                      <div className="h-[1px] bg-white/5 my-1 mx-2"></div>
                      <UserMenuItem icon={<LogOut size={16} />} label="Logout" danger onClick={onLogout} />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        ) : (
          <>
            <button onClick={() => onAuth('login')} className="text-[11px] md:text-[13px] font-black uppercase tracking-tighter text-gray-400 hover:text-white transition-colors px-2">Login</button>
            <button onClick={() => onAuth('signup')} className="bg-[#3ddc84] text-black text-[11px] md:text-[13px] font-black px-4 md:px-8 py-2 md:py-3.5 rounded-lg md:rounded-2xl hover:scale-105 transition-all shadow-xl shadow-emerald-500/20 active:scale-95 uppercase tracking-tighter">Sign Up</button>
          </>
        )}
      </div>
    </header>
  );
};

const UserMenuItem: React.FC<{ icon: React.ReactNode; label: string; danger?: boolean; onClick: () => void }> = ({ icon, label, danger, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left ${danger ? 'text-red-400 hover:bg-red-500/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
  >
    {icon}
    <span className="text-[11px] font-black uppercase tracking-tighter">{label}</span>
  </button>
);

const NavTab: React.FC<{ active?: boolean; label: string; icon: string; onClick: () => void }> = ({ active, label, icon, onClick }) => (
  <button 
    onClick={onClick} 
    className={`relative group flex items-center gap-2.5 px-6 py-2.5 rounded-[1rem] text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${active ? 'text-black' : 'text-gray-400 hover:text-white'}`}
  >
    {active && <div className="absolute inset-0 bg-[#3ddc84] rounded-[0.85rem] shadow-[0_0_20px_rgba(61,220,132,0.4)] -z-0"></div>}
    <span className="text-base relative z-10">{icon}</span>
    <span className="relative z-10">{label}</span>
  </button>
);

export default Navbar;
