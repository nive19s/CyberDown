
import React from 'react';

interface MediaPreviewProps {
  data: any;
}

const MediaPreview: React.FC<MediaPreviewProps> = ({ data }) => {
  const formatDuration = (seconds: number) => {
    if (!seconds) return '00:00';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const parts = [];
    if (hrs > 0) parts.push(hrs.toString().padStart(2, '0'));
    parts.push(mins.toString().padStart(2, '0'));
    parts.push(secs.toString().padStart(2, '0'));
    return parts.join(':');
  };

  const formatViews = (views: number) => {
    if (!views) return 'N/A';
    if (views >= 1000000) return (views / 1000000).toFixed(1) + 'M';
    if (views >= 1000) return (views / 1000).toFixed(1) + 'K';
    return views.toString();
  };

  return (
    <div className="glass rounded-2xl overflow-hidden border border-white/5 flex flex-col md:flex-row shadow-2xl">
      <div className="md:w-2/5 aspect-video bg-black relative group">
        <img 
          src={data.thumbnail || "https://picsum.photos/seed/cyber/1280/720"} 
          alt="Thumbnail" 
          className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
          </div>
        </div>
        <div className="absolute bottom-4 right-4 bg-black/80 px-2 py-1 rounded text-[10px] font-bold text-white backdrop-blur-sm">
          {formatDuration(data.duration)}
        </div>
      </div>

      <div className="flex-grow p-8 flex flex-col justify-between">
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <span className="px-2 py-1 bg-cyan-500/10 border border-cyan-500/20 text-[9px] font-black text-cyan-400 uppercase rounded tracking-widest shadow-[0_0_8px_rgba(34,211,238,0.2)]">Ready for decryption</span>
            <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">• ID: {data.id}</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-black text-white leading-tight mb-4 uppercase italic tracking-tight line-clamp-2">
            {data.title}
          </h2>
          <div className="flex flex-wrap gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <div className="flex items-center">
              <span className="w-3 h-3 rounded-full bg-cyan-500 mr-2 shadow-[0_0_5px_rgba(34,211,238,1)]"></span>
              {data.uploader}
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
              {formatViews(data.view_count)} Views
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              {data.upload_date ? data.upload_date.replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3') : 'Recent'}
            </div>
          </div>
        </div>
        
        <p className="mt-6 text-slate-400 text-sm leading-relaxed max-w-2xl line-clamp-2 opacity-80 italic">
          {data.description || 'Metadata extraction complete. Stream interceptors are active and locked on target source.'}
        </p>
      </div>
    </div>
  );
};

export default MediaPreview;
