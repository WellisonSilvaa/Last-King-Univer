'use client';

import React from 'react';
import { audioManager } from '@/lib/audio';

interface PixelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const PixelButton: React.FC<PixelButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  className = '',
  disabled = false,
  ...props
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    audioManager.playClick();
    if (onClick) {
      onClick(e);
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-accent text-dominant font-bold border-4 border-yellow-200 hover:bg-accent-hover shadow-[4px_4px_0px_#000000] active:translate-y-[2px] active:shadow-[2px_2px_0px_#000000]';
      case 'destructive':
        return 'bg-destructive text-white font-bold border-4 border-red-400 hover:bg-red-700 shadow-[4px_4px_0px_#000000] active:translate-y-[2px] active:shadow-[2px_2px_0px_#000000]';
      case 'secondary':
      default:
        return 'bg-secondary text-white font-bold border-4 border-secondary-surface hover:bg-secondary-surface shadow-[4px_4px_0px_#000000] active:translate-y-[2px] active:shadow-[2px_2px_0px_#000000]';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-[10px]';
      case 'lg':
        return 'px-6 py-3.5 text-[14px] uppercase tracking-wider';
      case 'md':
      default:
        return 'px-4 py-2 text-[12px]';
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`
        font-pixel pixel-font select-none transition-transform duration-75 relative inline-flex items-center justify-center gap-2 cursor-pointer
        ${getVariantStyles()}
        ${getSizeStyles()}
        ${disabled ? 'opacity-50 cursor-not-allowed active:translate-y-0 active:shadow-[4px_4px_0px_#000000]' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};
