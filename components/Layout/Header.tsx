
import React from 'react';

interface HeaderProps {
  onLogoClick: () => void;
  systemReady?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onLogoClick, systemReady }) => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 glass border-b border-white/5">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <div 
          className="flex items-center space-x-2 cursor-pointer group"
          onClick={onLogoClick}
        >
          <div className="w-8 h-8 border-2 border-cyan-400 rounded flex items-center justify-center group-hover:bg-cyan-400/10 transition-colors relative">
            <span className="text-cyan-400 font-bold text-sm tracking-tighter">CD</span>
            {systemReady !== undefined && (
              <div className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-[#020617] ${systemReady ? 'bg-green-500' : 'bg-red-500'}`}></div>
            )}
          </div>
          <span className="text-xl font-black tracking-widest text-white uppercase italic">CyberDown</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors uppercase tracking-widest">Dashboard</a>
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors uppercase tracking-widest">Network Stats</a>
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors uppercase tracking-widest">Integrations</a>
          <div className="flex items-center space-x-2">
            <div className={`w-1.5 h-1.5 rounded-full ${systemReady ? 'bg-green-400 shadow-[0_0_5px_rgba(74,222,128,0.5)]' : 'bg-red-400'}`}></div>
            <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">
              {systemReady ? 'Link Active' : 'Setup Required'}
            </span>
          </div>
        </nav>

        <button className="px-5 py-2 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/5 text-white text-xs font-bold uppercase tracking-widest rounded transition-all">
          Core Access
        </button>
      </div>
    </header>
  );
};

export default Header;
