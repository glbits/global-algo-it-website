import React from 'react';
import SectionTitle from '../components/SectionTitle';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-24 md:pt-32 pb-12 md:pb-20 px-6 min-h-screen animate-fade-in text-slate-800 dark:text-slate-200 transition-colors duration-300">
        <div className="max-w-4xl mx-auto">
            <div className="scroll-hidden">
                <SectionTitle title="Firm Profile" />
            </div>
            
            <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-6 rounded-sm border border-slate-200 dark:border-slate-800 prose prose-lg prose-slate dark:prose-invert text-slate-600 dark:text-slate-400 mb-12 text-sm md:text-base scroll-hidden delay-100 leading-relaxed font-light">
                <p className="mb-6">
                    <strong>Global Algo IT</strong> is a premier fintech software development firm headquartered in London with distributed nodes in New York and Singapore. We specialize in building low-latency algorithmic trading infrastructure for institutional clients and high-net-worth individuals.
                </p>
                <p>
                    Our core philosophy is simple: <strong>Remove the Human.</strong> We believe that in the age of High-Frequency Trading (HFT), manual execution is obsolete. Our systems rely on complex mathematical models, neural networks, and raw computational power to extract alpha from market inefficiencies.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-20">
                <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-8 rounded-sm border-l-2 border-cyan-600 dark:border-cyan-500 scroll-hidden delay-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-lg dark:shadow-none">
                    <h3 className="text-lg md:text-xl font-bold mb-4 text-slate-900 dark:text-white font-mono">VISION</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">To democratize access to institutional-grade quantitative tools, allowing retail traders to compete on a level playing field with hedge funds.</p>
                </div>
                <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-8 rounded-sm border-l-2 border-slate-900 dark:border-white scroll-hidden delay-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-lg dark:shadow-none">
                    <h3 className="text-lg md:text-xl font-bold mb-4 text-slate-900 dark:text-white font-mono">STACK</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Built on C++, Rust, and Python. We utilize co-located servers near exchange matching engines to ensure sub-millisecond data processing.</p>
                </div>
            </div>

            <h3 className="text-xl md:text-2xl font-bold mb-8 text-center scroll-hidden font-mono text-slate-900 dark:text-white">CORE COMPETENCIES</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Machine Learning", icon: "🧠" },
                    { label: "Statistical Arb", icon: "📊" },
                    { label: "Dark Pools", icon: "🌑" },
                    { label: "Order Flow", icon: "🌊" }
                ].map((m, i) => (
                    <div key={i} className={`text-center p-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-sm hover:border-cyan-500 transition-all cursor-default scroll-hidden delay-${i*100} shadow-sm`}>
                        <div className="text-3xl md:text-4xl mb-3">{m.icon}</div>
                        <div className="font-bold text-slate-500 dark:text-slate-300 text-xs md:text-sm font-mono uppercase">{m.label}</div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default AboutPage;