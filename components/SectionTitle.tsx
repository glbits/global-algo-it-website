import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => (
  <div className="text-center mb-8 md:mb-12">
    <h2 className="text-2xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 md:mb-4 uppercase tracking-widest font-mono transition-colors">
      <span className="text-cyan-600 dark:text-cyan-500">/</span> {title}
    </h2>
    <div className="w-16 md:w-24 h-0.5 bg-cyan-600 dark:bg-cyan-600 mx-auto mb-4 shadow-[0_0_10px_rgba(8,145,178,0.8)]"></div>
    {subtitle && <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base max-w-2xl mx-auto px-4 font-light tracking-wide transition-colors">{subtitle}</p>}
  </div>
);

export default SectionTitle;