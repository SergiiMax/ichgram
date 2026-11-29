import { cn } from '@/shared/lib';

interface AvatarProps {
  src: string | null;
  username: string;
  size?: number;
  className?: string;
}

export function Avatar({ src, username, size = 32, className }: AvatarProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-muted ring-1 ring-avatar-ring',
        className,
      )}
      style={{ width: size, height: size }}
    >
      {src ? (
        <img src={src} alt={username} className="size-full object-cover" />
      ) : (
        <span
          className="font-semibold text-secondary uppercase"
          style={{ fontSize: size * 0.4 }}
          aria-label={username}
        >
          {username.charAt(0)}
        </span>
      )}
    </span>
  );
}
