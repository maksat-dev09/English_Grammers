import { InputHTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={clsx(
            'w-full px-3 py-2 bg-white dark:bg-surface-900',
            'border-2 border-surface-200 dark:border-surface-700 rounded-lg',
            'text-surface-900 dark:text-surface-100',
            'placeholder:text-surface-400 dark:placeholder:text-surface-500',
            'focus-visible:outline-none focus-visible:border-brand-500 focus-visible:ring-0',
            'transition-colors duration-150',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            {
              'border-red-400 focus-visible:border-red-500': error,
            },
            className
          )}
          {...props}
        />
        {hint && !error && (
          <p className="mt-1 text-xs text-surface-500 dark:text-surface-400">{hint}</p>
        )}
        {error && (
          <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
