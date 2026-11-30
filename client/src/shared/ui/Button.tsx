import type { ComponentProps } from 'react';
import { buttonClasses, type ButtonVariant } from './buttonClasses';
import { Spinner } from './Spinner';

interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant;
  isLoading?: boolean;
}

export function Button({
  variant = 'primary',
  isLoading = false,
  type = 'button',
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={buttonClasses(variant, className)}
      {...props}
    >
      {isLoading ? <Spinner className="size-4 border-white/40 border-t-white" /> : children}
    </button>
  );
}
