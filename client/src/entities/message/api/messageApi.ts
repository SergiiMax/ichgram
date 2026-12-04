import type { MessagesPage } from '../model/types';
import { baseApi } from '@/shared/api';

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
    }),
  }),
});

export const { useGetMessagesInfiniteQuery } = messageApi;
