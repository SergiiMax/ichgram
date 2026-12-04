import type { ReactNode } from 'react';
import { generatePath, Link } from 'react-router';
import { ROUTES } from '@/shared/config';
import { formatTimeAgo } from '@/shared/lib';
import { Avatar } from '@/shared/ui';
import type { Notification, NotificationType } from '../model/types';

const TEXT: Record<NotificationType, string> = {
  like: 'liked your photo.',
  comment: 'commented your photo.',
  follow: 'started following you.',
};

interface NotificationItemProps {
  notification: Notification;
  action?: ReactNode;
}

export function NotificationItem({ notification, action }: NotificationItemProps) {
  const { sender } = notification;
  const profilePath = generatePath(ROUTES.profile, { username: sender.username });

  return (
    <li className="flex items-center gap-3 px-4 py-2 md:px-6">
      <Link to={profilePath} className="shrink-0">
        <Avatar src={sender.avatarUrl} username={sender.username} size={44} />
      </Link>
      <p className="min-w-0 flex-1 wrap-break-word">
        <Link to={profilePath} className="mr-1 font-semibold">
          {sender.username}
        </Link>
        {TEXT[notification.type]}{' '}
        <time dateTime={notification.createdAt} className="text-secondary">
          {formatTimeAgo(notification.createdAt)}
        </time>
      </p>
      {action}
    </li>
  );
}
