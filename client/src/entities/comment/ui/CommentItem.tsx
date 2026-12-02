import { ROUTES } from '@/shared/config';
import { formatTimeAgo } from '@/shared/lib';
import { Avatar } from '@/shared/ui';
import type { ReactNode } from 'react';
import { generatePath, Link } from 'react-router';
import type { Comment } from '../model/types';

interface CommentItemProps {
  comment: Comment;
  action?: ReactNode;
  footer?: ReactNode;
  onNavigate?: () => void;
}

export function CommentItem({ comment, action, footer, onNavigate }: CommentItemProps) {
  const profilePath = generatePath(ROUTES.profile, { username: comment.author.username });

  return (
    <li className="flex gap-3">
      <Link to={profilePath} onClick={onNavigate} className="shrink-0">
        <Avatar src={comment.author.avatarUrl} username={comment.author.username} size={32} />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="wrap-break-word">
          <Link to={profilePath} onClick={onNavigate} className="mr-1 font-semibold">
            {comment.author.username}
          </Link>
          {comment.text}
        </p>
        <p className="mt-1 flex gap-4 text-xs text-secondary">
          <time dateTime={comment.createdAt}>{formatTimeAgo(comment.createdAt)}</time>
          {comment.likesCount > 0 && (
            <span className="font-semibold">Likes: {comment.likesCount}</span>
          )}
          {footer}
        </p>
      </div>
      {action}
    </li>
  );
}
