
import React from 'react';

interface LegalProps {
    type: 'privacy' | 'terms';
    onBack: () => void;
}

const LegalView: React.FC<LegalProps> = ({ type, onBack }) => {
    const isPrivacy = type === 'privacy';

    return (
        <div className="max-w-4xl mx-auto py-12 px-6 glass rounded-2xl border border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <button
                onClick={onBack}
                className="mb-8 flex items-center space-x-2 text-cyan-400 font-bold uppercase tracking-tighter text-xs hover:text-white transition-colors"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                <span>Back to Terminal</span>
            </button>

            <h1 className="text-4xl font-black uppercase tracking-tighter mb-8 text-gradient">
                {isPrivacy ? 'Privacy Protocol' : 'Terms of Engagement'}
            </h1>

            <div className="space-y-8 text-slate-400 leading-relaxed font-medium">
                {isPrivacy ? (
                    <>
                        <section className="space-y-4">
                            <h2 className="text-white text-lg font-bold uppercase tracking-widest">1. Data Neutrality</h2>
                            <p>CyberDown operates as a stateless extraction layer. We do not persist, cache, or store any media data processed through our nodes. All data is piped directly to the requesting client.</p>
                        </section>
                        <section className="space-y-4">
                            <h2 className="text-white text-lg font-bold uppercase tracking-widest">2. Transmission Security</h2>
                            <p>We use industry-standard encryption protocols for all metadata requests. We do not track user IP addresses or request history beyond session-level rate limiting.</p>
                        </section>
                        <section className="space-y-4">
                            <h2 className="text-white text-lg font-bold uppercase tracking-widest">3. Third-Party Integration</h2>
                            <p>Our infrastructure interacts with public media APIs. We are not responsible for the privacy practices of external platforms. Ad networks may utilize cookies for personalized targeting.</p>
                        </section>
                    </>
                ) : (
                    <>
                        <section className="space-y-4">
                            <h2 className="text-white text-lg font-bold uppercase tracking-widest">1. Authorized Access</h2>
                            <p>By accessing CyberDown, you agree to utilize this tool only for content you are legally authorized to access or for which you have explicit permission from the copyright holder.</p>
                        </section>
                        <section className="space-y-4">
                            <h2 className="text-white text-lg font-bold uppercase tracking-widest">2. Usage Constraints</h2>
                            <p>This terminal is for individual processing only. Automated scraping, mass extraction, or redistribution of our backend logic is strictly prohibited.</p>
                        </section>
                        <section className="space-y-4">
                            <h2 className="text-white text-lg font-bold uppercase tracking-widest">3. Limitation of Liability</h2>
                            <p>CyberDown is provided as-is. We do not warrant the availability of extraction nodes for any specific media source and are not liable for any service interruptions.</p>
                        </section>
                    </>
                )}
            </div>

            <div className="mt-12 pt-8 border-t border-white/5 text-[10px] text-slate-600 font-bold uppercase tracking-widest">
                Last Updated: February 2024 // CyberDown Core v1.0
            </div>
        </div>
    );
};

export default LegalView;
