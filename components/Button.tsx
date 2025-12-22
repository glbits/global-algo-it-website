import React, { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  primary?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, primary, className = "", ...props }) => (
  <button 
    className={`px-8 py-3 rounded-sm font-mono tracking-widest text-sm transition-all duration-300 shadow-lg transform hover:-translate-y-1 ${
      primary 
        ? "bg-cyan-600 text-white hover:bg-cyan-500 hover:shadow-lg dark:hover:shadow-[0_0_20px_rgba(8,145,178,0.4)]" 
        : "bg-transparent border border-cyan-600 dark:border-cyan-500 text-cyan-700 dark:text-cyan-500 hover:bg-cyan-50 dark:hover:bg-cyan-500/10 hover:text-cyan-600 dark:hover:text-cyan-300"
    } ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;