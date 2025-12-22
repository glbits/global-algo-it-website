import React from 'react';
import { AlertTriangle, Activity } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { PERFORMANCE_DATA } from '../constants';

const PerformancePage: React.FC = () => {
  return (
    <div className="pt-24 md:pt-32 pb-12 md:pb-20 px-6 min-h-screen animate-fade-in text-slate-800 dark:text-slate-200 transition-colors duration-300">
        <div className="max-w-6xl mx-auto">
            <div className="scroll-hidden">
                <SectionTitle title="System Metrics" subtitle="Historical backtest and forward-test data." />
            </div>
            
            <div className="overflow-x-auto shadow-2xl rounded-sm border border-slate-200 dark:border-slate-800 mb-12 scroll-hidden delay-100 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors">
                <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                        <tr className="bg-slate-100/90 dark:bg-black/90 text-cyan-700 dark:text-cyan-500 text-xs font-mono uppercase tracking-wider transition-colors">
                            <th className="p-4 border-b border-slate-200 dark:border-slate-800">Period</th>
                            <th className="p-4 border-b border-slate-200 dark:border-slate-800">Signals Generated</th>
                            <th className="p-4 border-b border-slate-200 dark:border-slate-800">TP Hit</th>
                            <th className="p-4 border-b border-slate-200 dark:border-slate-800">SL Hit</th>
                            <th className="p-4 border-b border-slate-200 dark:border-slate-800 text-right">Win Rate</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm font-mono">
                        {PERFORMANCE_DATA.map((r, i) => (
                            <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors border-b border-slate-100 dark:border-slate-800/50">
                                <td className="p-4">{r.month}</td>
                                <td className="p-4">{r.calls}</td>
                                <td className="p-4 text-green-600 dark:text-green-400">{r.targets}</td>
                                <td className="p-4 text-red-600 dark:text-red-400">{r.sl}</td>
                                <td className="p-4 text-right font-bold text-slate-900 dark:text-white">{r.accuracy}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-6 rounded-sm text-xs text-slate-500 scroll-hidden delay-200 font-mono transition-colors">
                <h4 className="font-bold flex items-center gap-2 mb-2 text-orange-600 dark:text-orange-500"><AlertTriangle size={14}/> SIMULATION DISCLAIMER</h4>
                <p>
                    Hypothetical or simulated performance results have certain inherent limitations. Unlike an actual performance record, simulated results do not represent actual trading. Also, since the trades have not actually been executed, the results may have under-or-over compensated for the impact, if any, of certain market factors, such as lack of liquidity.
                </p>
            </div>
        </div>
    </div>
  );
};

export default PerformancePage;