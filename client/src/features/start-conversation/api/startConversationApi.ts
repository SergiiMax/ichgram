import type { Conversation } from '@/entities/conversation';
import { baseApi } from '@/shared/api';

export const startConversationApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    startConversation: build.mutation<Conversation, string>({
      query: (userId) => ({ url: '/conversations', method: 'POST', body: { userId } }),
      transformResponse: (response: { conversation: Conversation }) => response.conversation,
      invalidatesTags: (result) => (result ? ['Conversations'] : []),
    }),
  }),
});

export const { useStartConversationMutation } = startConversationApi;
