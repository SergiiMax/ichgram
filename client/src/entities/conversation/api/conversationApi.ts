import type { Conversation, LastMessage } from '../model/types';
import { baseApi, socket } from '@/shared/api';

interface ConversationUpdate {
  conversationId: string;
  lastMessage: LastMessage;
}

export const conversationApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getConversations: build.query<Conversation[], void>({
      query: () => '/conversations',
      transformResponse: (response: { conversations: Conversation[] }) => response.conversations,
      providesTags: ['Conversations'],
      async onCacheEntryAdded(
        _arg,
        { dispatch, getCacheEntry, updateCachedData, cacheDataLoaded, cacheEntryRemoved },
      ) {
        const handleUpdate = ({ conversationId, lastMessage }: ConversationUpdate) => {
          const isKnown = getCacheEntry().data?.some((item) => item.id === conversationId);
          if (!isKnown) {
            dispatch(baseApi.util.invalidateTags(['Conversations']));
            return;
          }

          updateCachedData((draft) => {
            const index = draft.findIndex((item) => item.id === conversationId);
            const conversation = draft[index];
            if (!conversation) return;
            conversation.lastMessage = lastMessage;
            conversation.updatedAt = lastMessage.createdAt;
            draft.splice(index, 1);
            draft.unshift(conversation);
          });
        };

        try {
          await cacheDataLoaded;
          socket.on('conversation:update', handleUpdate);
        } catch {
          // the cache entry was removed before the first response - nothing to listen to
        }

        await cacheEntryRemoved;
        socket.off('conversation:update', handleUpdate);
      },
    }),
  }),
});

export const { useGetConversationsQuery } = conversationApi;
