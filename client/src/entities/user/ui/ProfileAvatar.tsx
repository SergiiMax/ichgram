import { cn } from '@/shared/lib';
import { Avatar } from '@/shared/ui';

interface ProfileAvatarProps {
  src: string | null;
  username: string;
  size: number;
  className?: string;
}

export function ProfileAvatar({ src, username, size, className }: ProfileAvatarProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 rounded-full bg-linear-to-tr from-gradient-yellow via-gradient-pink to-gradient-purple p-0.75',
        className,
      )}
    >
      <span className="flex rounded-full bg-white p-1">
        <Avatar src={src} username={username} size={size} />
      </span>
    </span>
  );
}
