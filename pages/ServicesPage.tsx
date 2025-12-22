import React from 'react';
import { Power, ShieldAlert } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { usePopup } from '../contexts/PopupContext';

const ServicesPage: React.FC = () => {
  const { openPopup } = usePopup();
  return (
    <div className="pt-24 md:pt-32 pb-12 md:pb-20 px-6 min-h-screen animate-fade-in flex flex-col items-center transition-colors duration-300">
      <div className="max-w-7xl mx-auto w-full">
        <div className="scroll-hidden">
            <SectionTitle title="Algorithm Packages" subtitle="Pricing tiers for system access." />
        </div>
        
        <div className="flex flex-col items-center justify-center py-20 px-6 text-center bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-sm shadow-2xl border border-slate-200 dark:border-slate-800 max-w-4xl mx-auto scroll-hidden delay-100 relative overflow-hidden transition-colors">
            
            {/* Tech Glitch Effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500 animate-pulse"></div>

            <div className="w-24 h-24 bg-slate-100 dark:bg-slate-950 rounded-full flex items-center justify-center mb-6 border border-slate-200 dark:border-slate-800">
                <Power className="w-10 h-10 text-red-500 animate-pulse" />
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 font-mono">SYSTEM_OFFLINE</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-2xl font-light">
                Public access to HFT modules is currently suspended for server maintenance and upgrades.
                <br className="hidden md:block"/>
                <span className="text-cyan-600 dark:text-cyan-500">Node restart scheduled.</span>
            </p>
            
            <div className="bg-slate-100/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 p-6 rounded-sm max-w-xl mx-auto text-left transition-colors">
                <div className="flex items-start gap-4">
                    <ShieldAlert className="text-orange-500 flex-shrink-0 mt-1" size={24} />
                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-2 font-mono text-sm">NON-COMMERCIAL MODE ACTIVE</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            Until the system is back online, all dashboard data is simulated for educational purposes only. 
                            We are not accepting new subscriptions or capital deployment at this time.
                        </p>
                    </div>
                </div>
            </div>

            <button 
                onClick={openPopup}
                className="mt-12 px-8 py-3 bg-cyan-600 text-white font-bold rounded-sm hover:bg-cyan-500 transition-all shadow-lg font-mono text-sm tracking-widest"
            >
                REQUEST WAITLIST ACCESS
            </button>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;