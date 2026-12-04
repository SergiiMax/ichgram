import type { Conversation } from '../model/types';
import { baseApi } from '@/shared/api';

export const conversationApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getConversations: build.query<Conversation[], void>({
      query: () => '/conversations',
      transformResponse: (response: { conversations: Conversation[] }) => response.conversations,
      providesTags: ['Conversations'],
    }),
  }),
});

export const { useGetConversationsQuery } = conversationApi;
