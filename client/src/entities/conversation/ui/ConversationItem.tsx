import { generatePath, NavLink } from 'react-router';
import { ROUTES } from '@/shared/config';
import { cn, formatTimeAgo } from '@/shared/lib';
import { Avatar } from '@/shared/ui';
import type { Conversation } from '../model/types';

interface ConversationItemProps {
  conversation: Conversation;
  myId: string;
}

export function ConversationItem({ conversation, myId }: ConversationItemProps) {
  const { user, lastMessage } = conversation;

  let preview = 'No messages yet';
  if (lastMessage) {
    preview = lastMessage.senderId === myId ? `You: ${lastMessage.text}` : lastMessage.text;
  }

  return (
    <li>
      <NavLink
        to={generatePath(ROUTES.conversation, { conversationId: conversation.id })}
        className={({ isActive }) =>
          cn(
            'flex items-center gap-3 px-4 py-2 hover:bg-surface-input md:px-6',
            isActive && 'bg-surface-muted hover:bg-surface-muted',
          )
        }
      >
        <Avatar src={user.avatarUrl} username={user.username} size={56} />
        <span className="min-w-0 flex-1">
          <span className="block truncate">{user.username}</span>
          <span className="flex gap-1 text-sm text-secondary">
            <span className="truncate">{preview}</span>
            {lastMessage && (
              <time dateTime={lastMessage.createdAt} className="shrink-0">
                · {formatTimeAgo(lastMessage.createdAt)}
              </time>
            )}
          </span>
        </span>
      </NavLink>
    </li>
  );
}
