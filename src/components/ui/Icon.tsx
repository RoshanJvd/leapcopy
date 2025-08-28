"use client";

import React from 'react';
import { cn } from '@/lib/utils';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'accent1' | 'accent2' | 'accent3' | 'gray' | 'white' | 'black';
}

const iconSizes = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
  xl: 'w-10 h-10',
};

const iconColors = {
  primary: 'text-[var(--primary)]',
  secondary: 'text-[var(--secondary)]',
  accent1: 'text-[var(--accent1)]',
  accent2: 'text-[var(--accent2)]',
  accent3: 'text-[var(--accent3)]',
  gray: 'text-[var(--gray)]',
  white: 'text-[var(--white)]',
  black: 'text-[var(--black)]',
};

const Icon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ name, size = 'md', color = 'primary', className, ...props }, ref) => {
    // This would typically use a more sophisticated icon system
    // For now, we'll just render a placeholder with the icon name
    return (
      <svg
        ref={ref}
        className={cn(iconSizes[size], iconColors[color], className)}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        {/* This is a placeholder. In a real implementation, you would render the actual icon based on the name */}
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <text
          x="12"
          y="14"
          textAnchor="middle"
          fontSize="8"
          fill="currentColor"
          stroke="none"
        >
          {name}
        </text>
      </svg>
    );
  }
);

Icon.displayName = 'Icon';

export { Icon };