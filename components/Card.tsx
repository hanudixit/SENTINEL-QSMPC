
import React from 'react';

interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const Card: React.FC<CardProps> = ({ title, children, className = '', id }) => {
  return (
    <div id={id} className={`bg-brand-surface border border-brand-border rounded-lg shadow-lg p-4 sm:p-6 ${className}`}>
      <h2 className="text-lg font-bold text-brand-text mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>{title}</h2>
      {children}
    </div>
  );
};
