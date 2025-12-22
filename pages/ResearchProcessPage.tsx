import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { RESEARCH_STEPS } from '../constants';

const ResearchProcessPage: React.FC = () => {
  return (
    <div className="pt-24 md:pt-32 pb-12 md:pb-20 px-6 min-h-screen animate-fade-in text-slate-800 dark:text-slate-200 transition-colors duration-300">
        <div className="max-w-5xl mx-auto">
            <div className="scroll-hidden">
                <SectionTitle title="Execution Logic" subtitle="From data ingestion to order fill." />
            </div>
            
            <div className="relative border-l-2 border-slate-300 dark:border-slate-800 ml-2 md:ml-12 space-y-16">
                {RESEARCH_STEPS.map((step, index) => (
                    <div key={index} className={`relative pl-10 md:pl-16 scroll-hidden delay-${index * 100}`}>
                        <div className="absolute -left-[17px] top-0 bg-white dark:bg-slate-900 text-cyan-600 dark:text-cyan-500 w-9 h-9 rounded-sm flex items-center justify-center font-bold border border-cyan-600 dark:border-cyan-500 shadow-lg font-mono text-sm transition-colors">
                            {index < 9 ? `0${index + 1}` : index + 1}
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3 font-mono">{step.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed font-light border-l border-slate-200 dark:border-slate-800 pl-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-4 rounded-sm">{step.desc}</p>
                    </div>
                ))}
            </div>

            <div className="mt-20 p-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-sm shadow-2xl scroll-hidden delay-300 font-mono transition-colors">
                <h3 className="text-lg font-bold mb-4 border-b border-slate-200 dark:border-slate-800 pb-2 text-cyan-600 dark:text-cyan-400">JSON_OUTPUT_SAMPLE</h3>
                <div className="text-xs md:text-sm bg-slate-100 dark:bg-black p-6 rounded-sm text-green-600 dark:text-green-400 overflow-x-auto border border-slate-200 dark:border-slate-800 transition-colors">
                    <pre>{`{
  "signal_id": "AX-9920",
  "timestamp": "2024-12-01T14:30:05Z",
  "asset": "BTC-PERP",
  "direction": "LONG",
  "entry_zone": [42500.50, 42510.00],
  "stop_loss": 41800.00,
  "targets": [43200.00, 44500.00],
  "confidence_score": 0.94,
  "execution_mode": "LIMIT_ONLY"
}`}</pre>
                </div>
                <p className="mt-4 text-[10px] md:text-xs text-slate-500">
                    * Sample JSON payload delivered via WebSocket API.
                </p>
            </div>
        </div>
    </div>
  );
};

export default ResearchProcessPage;