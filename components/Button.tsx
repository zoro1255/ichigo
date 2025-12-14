import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "px-6 py-3 rounded uppercase font-bold tracking-widest text-sm transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-amber-600 text-white hover:bg-amber-500 shadow-lg shadow-amber-900/50 border border-amber-400/20",
    secondary: "bg-slate-700 text-slate-200 hover:bg-slate-600 shadow-lg shadow-black/50 border border-slate-600",
    danger: "bg-red-900/80 text-red-100 hover:bg-red-800 shadow-lg shadow-red-900/50 border border-red-800",
    outline: "bg-transparent border-2 border-slate-500 text-slate-400 hover:text-slate-200 hover:border-slate-300"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;