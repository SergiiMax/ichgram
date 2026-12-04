import { generatePath, Link } from 'react-router';
import type { UserPreview } from '@/entities/user';
import { ROUTES } from '@/shared/config';
import { Avatar, buttonClasses } from '@/shared/ui';

interface ChatIntroProps {
  user: UserPreview;
}

export function ChatIntro({ user }: ChatIntroProps) {
  return (
    <div className="flex flex-col items-center py-8 text-center">
      <Avatar src={user.avatarUrl} username={user.username} size={96} />
      <p className="mt-3 text-lg font-semibold">{user.username}</p>
      <p className="text-sm text-secondary">{user.username} · ICHgram</p>
      <Link
        to={generatePath(ROUTES.profile, { username: user.username })}
        className={buttonClasses('secondary', 'mt-4')}
      >
        View profile
      </Link>
    </div>
  );
}
