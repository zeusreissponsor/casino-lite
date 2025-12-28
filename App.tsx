
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import AuthModals from './components/AuthModals';
import HomeView from './views/HomeView';
import ProOnlyView from './views/ProOnlyView';
import SearchResultsView from './views/SearchResultsView';

export type PageId = 'home' | 'pro-only' | 'search';

export interface User {
  username: string;
  avatar: string;
  level: number;
  email: string;
  activeWalletCurrency: string;
  balance: string;
}

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activePage, setActivePage] = useState<PageId>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  
  const [authModal, setAuthModal] = useState<{ open: boolean; type: 'login' | 'signup' | 'forgot' }>({
    open: false,
    type: 'login'
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const openAuth = (type: 'login' | 'signup' | 'forgot') => {
    setAuthModal({ open: true, type });
  };

  const handleLogin = (username: string = 'LuckyPlayer') => {
    setIsLoggedIn(true);
    setUser({
      username,
      email: 'lucky@example.com',
      activeWalletCurrency: 'BTC',
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${username}`,
      level: 1,
      balance: '0.0000'
    });
    setAuthModal(prev => ({ ...prev, open: false }));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setActivePage('home');
  };

  const navigateTo = (page: string, extra: string = '') => {
    if (page === 'home') {
      setActivePage('home');
      setSearchQuery('');
    } else if (page === 'search' && extra) {
      setActivePage('search');
      setSearchQuery(extra);
    } else {
      setActivePage('pro-only');
    }
    
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActivePage = () => {
    switch (activePage) {
      case 'home': 
        return <HomeView isLoading={isLoading} onNavigate={navigateTo} isLoggedIn={isLoggedIn} />;
      case 'search':
        return <SearchResultsView isLoading={isLoading} initialQuery={searchQuery} onNavigate={navigateTo} />;
      case 'pro-only':
        return <ProOnlyView />;
      default: 
        return <HomeView isLoading={isLoading} onNavigate={navigateTo} isLoggedIn={isLoggedIn} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1115] text-white flex overflow-x-hidden">
      <Sidebar 
        activePage={activePage}
        onNavigate={navigateTo}
        isCollapsed={isSidebarCollapsed} 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)}
        isLoggedIn={isLoggedIn}
        user={user}
      />

      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${isSidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>
        <Navbar 
          onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          onAuth={openAuth}
          onNavigate={navigateTo}
          isSidebarCollapsed={isSidebarCollapsed}
          activePage={activePage}
          isLoggedIn={isLoggedIn}
          user={user}
          onLogout={handleLogout}
        />
        
        <main className="flex-1">
          {renderActivePage()}
        </main>
      </div>

      <AuthModals 
        isOpen={authModal.open} 
        onClose={() => setAuthModal(prev => ({ ...prev, open: false }))} 
        type={authModal.type} 
        setType={(type) => setAuthModal(prev => ({ ...prev, type }))}
        onLoginSuccess={handleLogin}
      />
    </div>
  );
};

export default App;
