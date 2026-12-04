import { generatePath, Link } from 'react-router';
import type { UserPreview } from '@/entities/user';
import { backIcon } from '@/shared/assets';
import { ROUTES } from '@/shared/config';
import { Avatar } from '@/shared/ui';

interface ChatHeaderProps {
  user: UserPreview;
}

export function ChatHeader({ user }: ChatHeaderProps) {
  return (
    <header className="flex items-center gap-3 border-b border-border px-4 py-4 md:px-6">
      <Link to={ROUTES.messages} aria-label="Back to chats" className="md:hidden">
        <img src={backIcon} alt="" width={24} height={24} />
      </Link>
      <Link
        to={generatePath(ROUTES.profile, { username: user.username })}
        className="flex min-w-0 items-center gap-3"
      >
        <Avatar src={user.avatarUrl} username={user.username} size={44} />
        <span className="truncate font-semibold">{user.username}</span>
      </Link>
    </header>
  );
}
