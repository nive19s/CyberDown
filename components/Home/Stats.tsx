
import React from 'react';

const Stats: React.FC = () => {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-8 py-20 border-t border-white/5">
      <StatItem label="Processed Data" value="4.2 PB" accent="white" />
      <StatItem label="Global Uptime" value="99.99%" accent="cyan" />
      <StatItem label="Global Nodes" value="152 Active" accent="white" />
      <StatItem label="Network Speed" value="10 Gbps" accent="purple" />
    </section>
  );
};

const StatItem: React.FC<{ label: string; value: string; accent: 'white' | 'cyan' | 'purple' }> = ({ label, value, accent }) => (
  <div className="flex flex-col">
    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{label}</span>
    <span className={`text-3xl md:text-4xl font-black italic tracking-tighter ${accent === 'cyan' ? 'text-cyan-400' : accent === 'purple' ? 'text-purple-400' : 'text-white'}`}>
      {value}
    </span>
  </div>
);

export default Stats;
