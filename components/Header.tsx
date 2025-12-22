import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cpu, Menu, X, Activity, Moon, Sun } from 'lucide-react';
import { PageType } from '../types';

interface HeaderProps {
  currentPage: PageType;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onOpenPopup: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

// Map PageType to route paths
const getRoutePath = (page: PageType): string => {
  const routeMap: Record<PageType, string> = {
    'home': '/',
    'services': '/services',
    'live-market': '/live-market',
    'about': '/about',
    'process': '/process',
    'performance': '/performance',
    'contact': '/contact',
    'disclaimer': '/disclaimer',
    'terms': '/terms',
    'privacy': '/privacy',
    'refund': '/refund'
  };
  return routeMap[page] || '/';
};

const Header: React.FC<HeaderProps> = ({ currentPage, isMenuOpen, onToggleMenu, onOpenPopup, theme, onToggleTheme }) => {
  const location = useLocation();

  const NavLink = ({ page, label, isSpecial }: { page: PageType; label: string, isSpecial?: boolean }) => {
    const path = getRoutePath(page);
    const isActive = location.pathname === path || 
                     (page === 'home' && location.pathname === '/') ||
                     (page === 'live-market' && (location.pathname === '/live-market' || location.pathname === '/terminal')) ||
                     (page === 'process' && (location.pathname === '/process' || location.pathname === '/logic')) ||
                     (page === 'performance' && (location.pathname === '/performance' || location.pathname === '/metrics')) ||
                     (page === 'contact' && (location.pathname === '/contact' || location.pathname === '/support'));

    return (
      <Link 
        to={path}
        onClick={() => onToggleMenu()}
        className={`font-mono text-sm tracking-wider transition-all duration-300 relative group ${
          isActive 
            ? "text-cyan-600 dark:text-cyan-400 font-bold" 
            : isSpecial 
              ? "text-green-600 dark:text-green-400 hover:text-green-500 flex items-center gap-1" 
              : "text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400"
        }`}
      >
        {isSpecial && <Activity size={16} className="animate-pulse" />}
        {label}
        {/* Hover underline animation */}
        {!isSpecial && (
          <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-600 dark:bg-cyan-500 transition-all duration-300 group-hover:w-full ${isActive ? 'w-full' : ''}`}></span>
        )}
      </Link>
    );
  };

  return (
    <header className="fixed w-full z-50 bg-white/90 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-2xl animate-slide-down transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-slate-900 dark:text-white tracking-widest flex items-center gap-2 cursor-pointer whitespace-nowrap group font-mono">
          <Cpu className="text-cyan-600 dark:text-cyan-500 transition-transform duration-500 group-hover:rotate-180" />
          GLOBAL<span className="text-cyan-600 dark:text-cyan-500">ALGO</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          <NavLink page="home" label="HUB" />
          <NavLink page="live-market" label="TERMINAL" isSpecial />
          <NavLink page="services" label="SYSTEMS" />
          <NavLink page="process" label="LOGIC" />
          <NavLink page="performance" label="METRICS" />
          <NavLink page="about" label="FIRM" />
          <NavLink page="contact" label="SUPPORT" />
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={onToggleTheme}
            className="p-2 rounded-full text-slate-500 hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-800"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button 
            onClick={onOpenPopup} 
            className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2 rounded-sm font-mono text-xs tracking-widest transition-all hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] active:scale-95 border border-cyan-400"
          >
            DEMO ACCESS
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button 
              onClick={onToggleTheme}
              className="p-2 text-slate-600 dark:text-slate-300"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="text-slate-900 dark:text-white transition-transform active:scale-90" onClick={onToggleMenu}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 absolute w-full h-screen px-6 py-4 flex flex-col gap-4 shadow-xl z-50 animate-fade-in transition-colors duration-300">
          <NavLink page="home" label="HUB" />
          <NavLink page="live-market" label="TERMINAL" isSpecial />
          <NavLink page="services" label="SYSTEMS" />
          <NavLink page="process" label="LOGIC" />
          <NavLink page="performance" label="METRICS" />
          <NavLink page="about" label="FIRM" />
          <NavLink page="contact" label="SUPPORT" />
          <button 
            onClick={() => { onOpenPopup(); onToggleMenu(); }} 
            className="bg-cyan-600 text-white py-3 rounded-sm font-mono mt-2 hover:bg-cyan-500 tracking-widest shadow-lg"
          >
            ACCESS DEMO
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
