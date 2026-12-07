import type { UserPreview } from '@/entities/user/@x/message';
import { cn } from '@/shared/lib';
import { Avatar } from '@/shared/ui';
import type { Message } from '../model/types';

interface MessageBubbleProps {
  message: Message;
  author: UserPreview;
  isMine: boolean;
}

export function MessageBubble({ message, author, isMine }: MessageBubbleProps) {
  return (
    <li className={cn('flex items-start gap-2', isMine && 'flex-row-reverse')}>
      <Avatar src={author.avatarUrl} username={author.username} size={28} />
      <div
        className={cn(
          'flex max-w-[75%] flex-col md:max-w-[60%]',
          isMine ? 'items-end' : 'items-start',
        )}
      >
        <p
          className={cn(
            'rounded-2xl px-4 py-3 text-sm wrap-break-word whitespace-pre-wrap',
            isMine ? 'bg-bubble-mine text-white' : 'bg-surface-muted',
            message.status === 'sending' && 'opacity-60',
          )}
        >
          {message.text}
        </p>
        {message.status === 'failed' && (
          <span className="mt-1 text-xs text-error">Not sent. Check your connection.</span>
        )}
      </div>
    </li>
  );
}
