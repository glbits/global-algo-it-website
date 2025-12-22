import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = "", onClick }) => (
  <div 
    onClick={onClick}
    className={`bg-white dark:bg-slate-800 p-6 md:p-8 rounded-sm shadow-xl border-l-4 border-cyan-600 dark:border-cyan-500 transition-all duration-300 hover:shadow-xl dark:hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:-translate-y-2 hover:border-cyan-500 dark:hover:border-cyan-400 group ${className}`}
  >
    {children}
  </div>
);

export default Card;