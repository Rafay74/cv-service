import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  premium?: boolean;
  className?: string;
}

export function Card({ children, premium = false, className = '', ...props }: CardProps) {
  return (
    <div 
      className={`bg-cream border border-outline rounded-[10px] overflow-hidden transition-all duration-300 hover:shadow-[0_4px_20px_rgba(13,27,42,0.05)] ${premium ? 'border-l-[3px] border-l-secondary rounded-l-[0px]' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
