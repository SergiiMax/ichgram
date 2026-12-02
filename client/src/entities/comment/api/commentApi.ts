import { baseApi } from '@/shared/api';
import type { CommentsPage } from '../model/types';

const PAGE_SIZE = 20;

export const commentApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getComments: build.infiniteQuery<CommentsPage, string, string | null>({
      infiniteQueryOptions: {
        initialPageParam: null,
        getNextPageParam: (lastPage) => lastPage.nextCursor,
      },
      query: ({ queryArg: postId, pageParam: cursor }) => ({
        url: `/posts/${postId}/comments`,
        params: cursor ? { limit: PAGE_SIZE, cursor } : { limit: PAGE_SIZE },
      }),
      providesTags: (_result, _error, postId) => [{ type: 'Comments', id: postId }],
    }),
  }),
});

export const { useGetCommentsInfiniteQuery } = commentApi;
