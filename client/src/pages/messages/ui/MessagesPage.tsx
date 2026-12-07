import { useParams } from 'react-router';
import { ChatList } from '@/widgets/chat-list';
import { cn } from '@/shared/lib';
import { ChatWindow } from '@/widgets/chat-window';

export function MessagesPage() {
  const { conversationId } = useParams();

  return (
    <div className="-mx-4 -my-6 flex h-[calc(100dvh-6.5rem)] md:h-[calc(100dvh-var(--spacing-footer))]">
      <div
        className={cn(
          'w-full md:block md:w-80 md:shrink-0 md:border-r md:border-border lg:w-panel',
          conversationId && 'hidden',
        )}
      >
        <ChatList />
      </div>

      <div className={cn('min-w-0 flex-1', !conversationId && 'hidden md:block')}>
        {conversationId ? (
          <ChatWindow key={conversationId} conversationId={conversationId} />
        ) : (
          <p className="flex h-full items-center justify-center text-secondary">
            Select a chat to start messaging
          </p>
        )}
      </div>
    </div>
  );
}
