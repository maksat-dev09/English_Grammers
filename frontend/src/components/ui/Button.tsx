import { ButtonHTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-150',
          'focus-ring disabled:opacity-50 disabled:cursor-not-allowed',
          {
            // Variants
            'bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700':
              variant === 'primary',
            'bg-surface-100 text-surface-900 hover:bg-surface-200 active:bg-surface-300 dark:bg-surface-800 dark:text-surface-100 dark:hover:bg-surface-700':
              variant === 'secondary',
            'border-2 border-surface-300 bg-transparent hover:bg-surface-50 active:bg-surface-100 dark:border-surface-700 dark:hover:bg-surface-900':
              variant === 'outline',
            'bg-transparent hover:bg-surface-100 active:bg-surface-200 dark:hover:bg-surface-800':
              variant === 'ghost',
            'bg-red-500 text-white hover:bg-red-600 active:bg-red-700':
              variant === 'danger',
            // Sizes
            'text-sm px-3 py-1.5': size === 'sm',
            'text-base px-4 py-2': size === 'md',
            'text-lg px-6 py-3': size === 'lg',
            // Full width
            'w-full': fullWidth,
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
