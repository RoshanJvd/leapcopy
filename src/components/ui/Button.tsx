"use client";

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)]',
        secondary: 'bg-[var(--secondary)] text-white hover:bg-[var(--secondary)] hover:opacity-90',
        outline: 'border border-[var(--primary)] text-[var(--primary)] bg-transparent hover:bg-[var(--primary-lighter)]',
        ghost: 'bg-transparent hover:bg-[var(--primary-lighter)] text-[var(--primary)]',
        link: 'bg-transparent underline-offset-4 hover:underline text-[var(--primary)] hover:bg-transparent',
        destructive: 'bg-[var(--accent1)] text-white hover:bg-[var(--accent1)] hover:opacity-90',
        warning: 'bg-[var(--accent2)] text-[var(--dark-gray)] hover:bg-[var(--accent2)] hover:opacity-90',
        info: 'bg-[var(--accent3)] text-white hover:bg-[var(--accent3)] hover:opacity-90',
      },
      size: {
        default: 'h-10 py-2 px-4',
        sm: 'h-9 px-3 rounded-md',
        lg: 'h-11 px-8 rounded-md',
        icon: 'h-10 w-10',
      },
      rounded: {
        default: 'rounded-md',
        full: 'rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      rounded: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  // ...existing code...
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, rounded, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, rounded, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };