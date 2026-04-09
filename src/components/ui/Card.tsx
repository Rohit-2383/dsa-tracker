import { ReactNode, HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ children, className = '', ...props }: CardProps) {
  return (
    <div
      className={`bg-bg-secondary border border-border-subtle rounded-xl p-4 transition-all duration-200 hover:border-border-strong hover:shadow-lg ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}