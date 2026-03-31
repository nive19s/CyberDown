
import React, { useState, useEffect } from 'react';
import Header from './components/Layout/Header';
import Hero from './components/Home/Hero';
import Features from './components/Home/Features';
import Stats from './components/Home/Stats';
import ResultsView from './components/Results/ResultsView';
import Footer from './components/Layout/Footer';
import LegalView from './components/Legal/LegalView';

const App: React.FC = () => {
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mediaData, setMediaData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [systemStatus, setSystemStatus] = useState<{ yt: boolean, ff: boolean, allClear: boolean } | null>(null);
  const [currentView, setCurrentView] = useState<'main' | 'privacy' | 'terms'>('main');

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const res = await fetch('/api/v1/status');
        const data = await res.json();
        setSystemStatus(data);
      } catch (e) {
        console.error("Failed to check system status");
      }
    };
    checkStatus();
  }, []);

  const handleFetch = async (url: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/v1/metadata', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Network connection failed');

      setMediaData({ ...data, sourceUrl: url });
      setShowResults(true);
    } catch (err: any) {
      setError(err.message);
      console.error('Fetch Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setShowResults(false);
    setMediaData(null);
    setError(null);
    setCurrentView('main');
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <Header onLogoClick={handleReset} systemReady={systemStatus?.allClear} />

      <main className="flex-grow container mx-auto px-4 pt-24 pb-32">
        {systemStatus && !systemStatus.allClear && (
          <div className="mb-8 p-4 glass border border-red-500/30 rounded-xl bg-red-500/5 animate-pulse">
            <div className="flex items-center space-x-3 text-red-400 font-bold uppercase tracking-tighter text-xs">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              <span>Critical: Dependencies Missing from System PATH</span>
            </div>
            <div className="mt-4 grid md:grid-cols-2 gap-4">
              <a href="https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe" className={`p-3 rounded border text-[10px] font-black uppercase tracking-widest ${systemStatus.yt ? 'border-green-500/30 text-green-400' : 'border-red-500/30 text-red-400 bg-red-500/10'}`}>
                1. yt-dlp: {systemStatus.yt ? 'DETECTED' : 'DOWNLOAD REQUIRED'}
              </a>
              <a href="https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-full.zip" className={`p-3 rounded border text-[10px] font-black uppercase tracking-widest ${systemStatus.ff ? 'border-green-500/30 text-green-400' : 'border-red-500/30 text-red-400 bg-red-500/10'}`}>
                2. FFmpeg: {systemStatus.ff ? 'DETECTED' : 'DOWNLOAD REQUIRED'}
              </a>
            </div>
          </div>
        )}

        {currentView === 'main' ? (
          <>
            {!showResults ? (
              <>
                <Hero onFetch={handleFetch} isLoading={isLoading} error={error} />
                <Features />
                <Stats />
              </>
            ) : (
              <ResultsView data={mediaData} />
            )}
          </>
        ) : (
          <LegalView type={currentView as 'privacy' | 'terms'} onBack={handleReset} />
        )}
      </main>

      <Footer onLinkClick={(page) => setCurrentView(page as any)} />

      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px]"></div>
      </div>
    </div>
  );
};

export default App;
