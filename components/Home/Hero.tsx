
import React, { useState } from 'react';

interface HeroProps {
  onFetch: (url: string) => void;
  isLoading: boolean;
  error: string | null;
}

const Hero: React.FC<HeroProps> = ({ onFetch, isLoading, error }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onFetch(url);
    }
  };

  return (
    <section className="text-center py-20 animate-fade-in">
      <div className="inline-flex items-center space-x-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-8">
        <div className={`w-2 h-2 rounded-full ${isLoading ? 'bg-purple-500 animate-ping' : 'bg-cyan-400 animate-pulse'}`}></div>
        <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">
          {isLoading ? 'Decrypting Stream...' : 'System Ready'}
        </span>
      </div>

      <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-4">
        Decode. Download.<br />
        <span className="text-gradient">Media Extractor.</span>
      </h1>

      <p className="max-w-2xl mx-auto text-slate-400 text-lg mb-12">
        Intercept ultra-high definition video and audio streams via our proprietary 
        multi-threaded extraction engine.
      </p>

      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto relative group">
        <div className={`absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg blur opacity-30 ${isLoading ? 'opacity-80' : 'group-hover:opacity-50'} transition duration-1000 group-hover:duration-200`}></div>
        <div className="relative flex flex-col md:flex-row glass rounded-lg overflow-hidden border border-white/10">
          <div className="flex-grow flex items-center px-6 py-4">
            <svg className="w-5 h-5 text-slate-500 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            <input 
              type="text" 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste media stream URL (YouTube, FB, IG...)" 
              className="w-full bg-transparent outline-none text-white placeholder-slate-500 text-sm"
              disabled={isLoading}
            />
          </div>
          <button 
            type="submit"
            disabled={isLoading || !url}
            className={`bg-gradient-to-r from-cyan-500 to-purple-600 px-8 py-4 font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 hover:brightness-110 transition-all ${isLoading ? 'animate-pulse grayscale cursor-not-allowed' : ''}`}
          >
            <span>{isLoading ? 'Processing...' : 'Fetch Media'}</span>
            <svg className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </form>
      
      {error && (
        <div className="mt-6 text-red-400 text-xs font-black uppercase tracking-widest animate-bounce">
          Critical Error: {error}
        </div>
      )}

      <div className="flex flex-wrap justify-center items-center gap-8 mt-12 opacity-40 grayscale hover:grayscale-0 transition-all">
        <PlatformIcon name="YouTube" icon="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
        <PlatformIcon name="Facebook" icon="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-8.778h-2.955v-3.424h2.955v-2.527c0-2.925 1.787-4.516 4.396-4.516 1.25 0 2.324.093 2.637.135v3.056h-1.808c-1.419 0-1.694.675-1.694 1.664v2.188h3.384l-.441 3.424h-2.943v8.778h6.11c.732 0 1.325-.593 1.325-1.324v-21.351c0-.732-.593-1.325-1.325-1.325z" />
        <PlatformIcon name="Instagram" icon="M12 0c-3.263 0-3.67.014-4.947.072-1.274.057-2.143.26-2.903.555-.786.305-1.451.713-2.113 1.376-.663.662-1.07 1.327-1.376 2.113-.295.76-.498 1.629-.555 2.903-.058 1.277-.072 1.684-.072 4.947s.014 3.67.072 4.947c.057 1.274.26 2.143.555 2.903.305.786.713 1.451 1.376 2.113.662.663 1.327 1.07 2.113 1.376.76.295 1.629.498 2.903.555 1.277.058 1.684.072 4.947.072s3.67-.014 4.947-.072c1.274-.057 2.143-.26 2.903-.555.786-.305 1.451-.713 2.113-1.376.662-.663 1.07-1.327 1.376-2.113.295-.76.498-1.629.555-2.903.058-1.277.072-1.684.072-4.947s-.014-3.67-.072-4.947c-.057-1.274-.26-2.143-.555-2.903-.305-.786-.713-1.451-1.376-2.113-.663-.662-1.327-1.07-2.113-1.376-.76-.295-1.629-.498-2.903-.555-1.277-.058-1.684-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        <PlatformIcon name="Vimeo" icon="M22.396 7.164c-.093 2.026-1.507 4.799-4.245 8.32-2.84 3.701-5.238 5.551-7.193 5.551-1.214 0-2.234-1.119-3.065-3.359l-1.666-6.1c-.625-2.352-1.213-3.528-1.761-3.528-.124 0-.556.257-1.296.774l-.776-1.002c.75-.658 1.5-1.316 2.251-1.974 1.026-.851 1.802-1.303 2.327-1.356 1.236-.123 1.996.726 2.28 2.546.333 2.128.563 3.448.69 3.959.38 2.174.801 3.26 1.265 3.26.356 0 1.056-.588 2.106-1.764 1.045-1.176 1.603-2.071 1.671-2.684.125-1.074-.325-1.612-1.351-1.612-.477 0-1.013.109-1.611.328 1.011-3.308 2.946-4.912 5.805-4.814 2.115.074 3.113 1.48 2.992 4.225z" />
      </div>
    </section>
  );
};

const PlatformIcon: React.FC<{ name: string; icon: string }> = ({ name, icon }) => (
  <div className="flex items-center space-x-2 cursor-pointer hover:opacity-100 group transition-all">
    <svg className="w-5 h-5 group-hover:text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
      <path d={icon} />
    </svg>
    <span className="text-[10px] font-black uppercase tracking-widest">{name}</span>
  </div>
);

export default Hero;
