
import React from 'react';

const Features: React.FC = () => {
  return (
    <section className="grid md:grid-cols-3 gap-6 py-12">
      <FeatureCard 
        title="4K Stream Support" 
        description="Extract raw data at source resolution without compression artifacts or bit-rate loss."
        icon="HD"
        accent="cyan"
      />
      <FeatureCard 
        title="Instant Extraction" 
        description="Multi-threaded interceptors ensure your media is ready for download in under 300ms."
        icon="⚡"
        accent="purple"
      />
      <FeatureCard 
        title="Secure Tunneling" 
        description="Every request is proxied through encrypted global nodes to protect your originating IP."
        icon="🔒"
        accent="blue"
      />
    </section>
  );
};

const FeatureCard: React.FC<{ title: string; description: string; icon: string; accent: 'cyan' | 'purple' | 'blue' }> = ({ title, description, icon, accent }) => {
  const accentClasses = {
    cyan: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
    purple: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
  };

  return (
    <div className="glass rounded-xl p-8 border border-white/5 hover:border-white/10 transition-all group relative overflow-hidden">
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 border ${accentClasses[accent]} font-bold text-xs`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-4 text-white uppercase tracking-tight">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
      
      {/* Decorative lines */}
      <div className={`absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r ${accent === 'cyan' ? 'from-cyan-500' : accent === 'purple' ? 'from-purple-500' : 'from-blue-500'} to-transparent opacity-50`}></div>
    </div>
  );
};

export default Features;
