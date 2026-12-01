import { cn } from '@/shared/lib';
import { useLogoutMutation } from '../api/authApi';
import type { ReactNode } from 'react';

interface LogoutButtonProps {
  className?: string;
  children?: ReactNode;
}

export function LogoutButton({ className, children = 'Log out' }: LogoutButtonProps) {
  const [logoutUser, { isLoading }] = useLogoutMutation();

  return (
    <button
      type="button"
      onClick={() => logoutUser()}
      disabled={isLoading}
      aria-label="Log out"
      className={cn('text-left disabled:opacity-50', className)}
    >
      {children}
    </button>
  );
}
