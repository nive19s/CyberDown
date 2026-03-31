
import React from 'react';

interface FormatItem {
  id: string;
  quality: string;
  resolution: string;
  size: string;
  format?: string;
  meta: string;
  active?: boolean;
}

interface FormatSectionProps {
  type: 'video' | 'audio';
  title: string;
  sourceUrl: string;
  items: FormatItem[];
}

const FormatSection: React.FC<FormatSectionProps> = ({ type, title, sourceUrl, items }) => {
  const handleDownload = (formatId: string) => {
    // Construct the stream URL
    const streamUrl = `/api/v1/stream?url=${encodeURIComponent(sourceUrl)}&format_id=${formatId}&mode=${type}`;
    
    // In a real app, this initiates the chunked browser download
    window.location.href = streamUrl;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 glass rounded-lg text-cyan-400 border border-cyan-500/20">
            {type === 'video' ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            )}
          </div>
          <h3 className="text-xl font-bold text-white uppercase tracking-tight italic">{title}</h3>
        </div>
        <div className="px-3 py-1 glass rounded-full text-[9px] font-black text-slate-500 uppercase tracking-widest border border-white/5">
          {type === 'video' ? 'ENCRYPTED MP4' : 'HQ DECODING'}
        </div>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => (
          <div 
            key={idx} 
            onClick={() => handleDownload(item.id)}
            className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer group ${item.active ? 'bg-cyan-500/5 border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.05)]' : 'glass border-white/5 hover:border-white/20'}`}
          >
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 rounded flex items-center justify-center font-black text-[10px] ${item.active ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'bg-white/5 text-slate-500 border border-white/10 group-hover:text-white transition-colors'}`}>
                {item.resolution === 'Audio' ? 'AUD' : item.resolution}
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">{item.quality}</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                  {item.format ? `${item.format} • ` : ''}{item.size} • {item.meta}
                </div>
              </div>
            </div>
            <button 
              className={`px-4 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest flex items-center space-x-2 transition-all ${item.active ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20' : 'bg-white/5 text-slate-400 border border-white/10 group-hover:bg-white group-hover:text-black'}`}
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>{type === 'video' ? 'Fetch' : 'Rip'}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FormatSection;
