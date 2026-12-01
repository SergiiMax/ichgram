import type { ReactNode } from 'react';
import type { UserPreview } from '../model/types';
import { generatePath, Link } from 'react-router';
import { ROUTES } from '@/shared/config';
import { Avatar } from '@/shared/ui';

interface UserRowProps {
  user: UserPreview;
  action?: ReactNode;
  onNavigate?: () => void;
}

export function UserRow({ user, action, onNavigate }: UserRowProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-2">
      <Link
        to={generatePath(ROUTES.profile, { username: user.username })}
        onClick={onNavigate}
        className="flex min-w-0 flex-1 items-center gap-3"
      >
        <Avatar src={user.avatarUrl} username={user.username} size={44} />
        <span className="min-w-0">
          <span className="block truncate font-semibold">{user.username}</span>
          {user.fullName && <span className="block truncate text-secondary">{user.fullName}</span>}
        </span>
      </Link>
      {action}
    </div>
  );
}
