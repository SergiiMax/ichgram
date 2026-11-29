import { cn } from '@/shared/lib';
import { useLogoutMutation } from '../api/authApi';

interface LogoutButtonProps {
  className?: string;
}

export function LogoutButton({ className }: LogoutButtonProps) {
  const [logoutUser, { isLoading }] = useLogoutMutation();

  return (
    <button
      type="button"
      onClick={() => logoutUser()}
      disabled={isLoading}
      className={cn('text-left disabled:opacity-50', className)}
    >
      Log out
    </button>
  );
}
