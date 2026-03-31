
import React from 'react';

const DownloadProgress: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full z-50 glass border-t border-white/10 shadow-2xl animate-slide-up">
      <div className="container mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <div className="relative flex items-center justify-center">
            <svg className="w-12 h-12 transform -rotate-90">
              <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/10" />
              <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="transparent" strokeDasharray="125.6" strokeDashoffset="44" className="text-cyan-400 transition-all duration-1000" />
            </svg>
            <span className="absolute text-[10px] font-black text-white italic">65%</span>
          </div>
          <div>
            <div className="text-[9px] font-black text-cyan-400 uppercase tracking-widest">Active Download</div>
            <div className="text-xs font-bold text-white truncate max-w-[200px]">Cyberpunk_2077_Trailer_4...</div>
          </div>
        </div>

        <div className="flex-grow max-w-2xl w-full">
          <div className="flex justify-between items-end mb-2">
            <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">12.4 MB/s • 450 MB / 1.4 GB</div>
            <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest italic">ETC: 1m 12s</div>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
            <div className="h-full bg-gradient-to-r from-cyan-500 to-purple-600 w-[65%] rounded-full relative">
              <div className="absolute top-0 right-0 h-full w-2 bg-white/30 blur-sm"></div>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button className="w-10 h-10 rounded-lg glass border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          <button className="w-10 h-10 rounded-lg glass border border-white/10 flex items-center justify-center hover:bg-red-500/20 hover:border-red-500/40 transition-colors">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DownloadProgress;
