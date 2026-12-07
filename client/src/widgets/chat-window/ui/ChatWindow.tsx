import { Fragment, useLayoutEffect, useRef, type UIEvent } from 'react';
import { useGetConversationsQuery } from '@/entities/conversation';
import {
  formatMessageDate,
  isNewBlock,
  MessageBubble,
  useGetMessagesInfiniteQuery,
} from '@/entities/message';
import { useGetMeQuery } from '@/entities/viewer';
import { useInfiniteScroll } from '@/shared/lib';
import { Spinner } from '@/shared/ui';
import { ChatHeader } from './ChatHeader';
import { ChatIntro } from './ChatIntro';
import { MessageForm } from '@/features/send-message';

const BOTTOM_THRESHOLD = 100;

interface ChatWindowProps {
  conversationId: string;
}

export function ChatWindow({ conversationId }: ChatWindowProps) {
  const { data: me } = useGetMeQuery();
  const { data: conversations, isFetching: isListFetching } = useGetConversationsQuery();
  const { data, isLoading, isError, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useGetMessagesInfiniteQuery(conversationId);

  const conversation = conversations?.find((item) => item.id === conversationId);
  const isReady = Boolean(me && conversation && data);
  const pagesCount = data?.pages.length ?? 0;
  const newest = data?.pages[0]?.messages[0];
  const newestId = newest?.id;
  const isNewestMine = newest?.senderId === me?.id;

  const scrollRef = useRef<HTMLDivElement>(null);
  const prevPagesCountRef = useRef(0);
  const prevScrollHeightRef = useRef(0);
  const isAtBottomRef = useRef(true);
  const sentinelRef = useInfiniteScroll(
    fetchNextPage,
    isReady && hasNextPage && !isFetchingNextPage,
  );

  useLayoutEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const isFirstRender = prevPagesCountRef.current === 0;
    const olderPageAdded = !isFirstRender && pagesCount > prevPagesCountRef.current;

    if (olderPageAdded) {
      container.scrollTop += container.scrollHeight - prevScrollHeightRef.current;
    } else if (isFirstRender || isAtBottomRef.current || isNewestMine) {
      container.scrollTop = container.scrollHeight;
    }
    prevPagesCountRef.current = pagesCount;
  }, [isReady, pagesCount, newestId, isNewestMine]);

  useLayoutEffect(() => {
    prevScrollHeightRef.current = scrollRef.current?.scrollHeight ?? 0;
  });

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const { scrollHeight, scrollTop, clientHeight } = event.currentTarget;
    isAtBottomRef.current = scrollHeight - scrollTop - clientHeight < BOTTOM_THRESHOLD;
  };

  if ((isError && !data) || (conversations && !conversation && !isListFetching)) {
    return (
      <p className="flex h-full items-center justify-center text-secondary">
        Conversation not found
      </p>
    );
  }

  if (!me || !conversation || isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  const { user } = conversation;
  const messages = data?.pages.flatMap((page) => page.messages).reverse() ?? [];

  return (
    <section className="flex h-full flex-col">
      <ChatHeader user={user} />

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex flex-1 flex-col overflow-y-auto px-4 pb-4 [overflow-anchor:none] md:px-6"
      >
        {hasNextPage ? (
          <div ref={sentinelRef} className="flex justify-center py-4">
            {isFetchingNextPage && <Spinner />}
          </div>
        ) : (
          <ChatIntro user={user} />
        )}

        <ol className="mt-auto flex flex-col gap-2">
          {messages.map((message, index) => {
            const isMine = message.senderId === me.id;
            return (
              <Fragment key={message.id}>
                {isNewBlock(message.createdAt, messages[index - 1]?.createdAt) && (
                  <li className="py-4 text-center text-xs font-medium text-secondary">
                    <time dateTime={message.createdAt}>{formatMessageDate(message.createdAt)}</time>
                  </li>
                )}
                <MessageBubble message={message} author={isMine ? me : user} isMine={isMine} />
              </Fragment>
            );
          })}
        </ol>
      </div>
      <MessageForm conversationId={conversationId} senderId={me.id} />
    </section>
  );
}
