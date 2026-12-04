import { ConversationItem, useGetConversationsQuery } from '@/entities/conversation';
import { useGetMeQuery } from '@/entities/viewer';
import { Spinner } from '@/shared/ui';

export function ChatList() {
  const { data: me } = useGetMeQuery();
  const { data: conversations, isLoading } = useGetConversationsQuery();

  return (
    <section className="flex h-full flex-col">
      <h1 className="px-4 pt-6 pb-4 text-lg font-bold md:px-6 md:pt-9 md:pb-10">{me?.username}</h1>

      {isLoading && (
        <div className="flex justify-center py-8">
          <Spinner />
        </div>
      )}

      {conversations && conversations.length === 0 && (
        <p className="px-4 text-sm text-secondary md:px-6">
          No messages yet. Open a profile and tap Message.
        </p>
      )}

      {me && conversations && conversations.length > 0 && (
        <ul className="flex-1 overflow-y-auto">
          {conversations.map((conversation) => (
            <ConversationItem key={conversation.id} conversation={conversation} myId={me.id} />
          ))}
        </ul>
      )}
    </section>
  );
}
