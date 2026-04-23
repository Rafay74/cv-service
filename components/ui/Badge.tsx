import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className = '', ...props }: BadgeProps) {
  return (
    <span 
      className={`inline-flex items-center justify-center px-2.5 py-1 rounded-[5px] bg-success/10 text-success text-sm font-semibold tracking-wide ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
