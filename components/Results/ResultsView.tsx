
import React from 'react';
import MediaPreview from './MediaPreview';
import FormatSection from './FormatSection';

interface ResultsViewProps {
  data: any;
}

const ResultsView: React.FC<ResultsViewProps> = ({ data }) => {
  if (!data) return null;

  // Filter formats into categories
  const seenRes = new Set();
  const videoFormats = data.formats
    .filter((f: any) => f.vcodec !== 'none' && f.resolution !== 'Audio')
    .filter((f: any) => {
      const resName = f.resolution || f.quality || '';
      const height = resName.match(/\d{3,4}/) ? resName.match(/\d{3,4}/)[0] : resName;
      if (!height || seenRes.has(height)) return false;
      seenRes.add(height);
      return true;
    })
    .slice(0, 6); // Top 6 unique resolutions
    
  const audioFormats = [
    { id: 'audio_360', quality: '360kbps MP3', meta: 'High Quality Sync' },
    { id: 'audio_120', quality: '120kbps MP3', meta: 'Standard Quality' }
  ];

  // Helper to format bytes
  const formatBytes = (bytes: number) => {
    if (!bytes) return 'Unknown Size';
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return parseFloat((bytes / Math.pow(1024, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-fade-in">
      <MediaPreview data={data} />
      
      <div className="grid lg:grid-cols-2 gap-12">
        <FormatSection 
          type="video" 
          title="Video Decryptions" 
          sourceUrl={data.sourceUrl}
          items={videoFormats.map((f: any) => ({
            id: f.id,
            quality: f.quality || 'Standard Quality',
            resolution: f.resolution || 'Auto',
            size: formatBytes(f.size),
            format: f.format?.toUpperCase(),
            meta: `${f.fps ? f.fps + 'fps' : ''} ${f.vcodec && f.vcodec !== 'none' ? f.vcodec : ''} + HQ AUDIO`.trim(),
            active: false
          }))}
        />
        
        <div className="space-y-8">
          <FormatSection 
            type="audio" 
            title="Audio Extractions" 
            sourceUrl={data.sourceUrl}
            items={audioFormats.map((f: any) => ({
              id: f.id,
              quality: f.quality,
              resolution: 'AUD',
              size: 'Dynamic Size',
              meta: f.meta
            }))}
          />

          <div className="glass rounded-xl p-6 border border-white/5 space-y-6">
            <h4 className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">Post-Processing</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Checkbox label="Auto-Metadata (ID3)" checked={true} />
              <Checkbox label="Embed Thumbnail" checked={true} />
              <Checkbox label="Normalize Volume" checked={false} />
              <Checkbox label="Cyber-Proxy Route" checked={true} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Checkbox: React.FC<{ label: string; checked: boolean }> = ({ label, checked }) => (
  <label className="flex items-center space-x-3 cursor-pointer group">
    <div className={`w-5 h-5 rounded border border-white/20 flex items-center justify-center transition-all ${checked ? 'bg-cyan-500 border-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]' : 'group-hover:border-white/40'}`}>
      {checked && (
        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      )}
    </div>
    <span className="text-xs font-bold text-slate-300 tracking-tight group-hover:text-white transition-colors">{label}</span>
  </label>
);

export default ResultsView;
