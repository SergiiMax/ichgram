import type { Message, MessagesPage } from '../model/types';
import { baseApi, socket } from '@/shared/api';

const PAGE_SIZE = 30;

export const messageApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMessages: build.infiniteQuery<MessagesPage, string, string | null>({
      infiniteQueryOptions: {
        initialPageParam: null,
        getNextPageParam: (lastPage) => lastPage.nextCursor,
      },
      query: ({ queryArg: conversationId, pageParam: cursor }) => ({
        url: `/conversations/${conversationId}/messages`,
        params: cursor ? { limit: PAGE_SIZE, cursor } : { limit: PAGE_SIZE },
      }),
      async onCacheEntryAdded(
        conversationId,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved },
      ) {
        const joinRoom = () => socket.emit('joinRoom', conversationId);

        const handleMessage = (message: Message) => {
          if (message.conversationId !== conversationId) return;
          updateCachedData((draft) => {
            const isDuplicate = draft.pages.some((page) =>
              page.messages.some((item) => item.id === message.id),
            );
            if (!isDuplicate) draft.pages[0]?.messages.unshift(message);
          });
        };

        try {
          await cacheDataLoaded;
          joinRoom();
          socket.on('connect', joinRoom);
          socket.on('chat:message', handleMessage);
        } catch {
          // the cache entry was removed before the first response - nothing to listen to
        }

        await cacheEntryRemoved;
        socket.off('connect', joinRoom);
        socket.off('chat:message', handleMessage);
        socket.emit('leaveRoom', conversationId);
      },
    }),
  }),
});

export const { useGetMessagesInfiniteQuery } = messageApi;
