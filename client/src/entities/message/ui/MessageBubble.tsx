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
      <p
        className={cn(
          'max-w-[75%] rounded-2xl px-4 py-3 text-sm wrap-break-word whitespace-pre-wrap md:max-w-[60%]',
          isMine ? 'bg-bubble-mine text-white' : 'bg-surface-muted',
        )}
      >
        {message.text}
      </p>
    </li>
  );
}
