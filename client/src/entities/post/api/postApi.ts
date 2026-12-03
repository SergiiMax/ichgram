import { baseApi } from '@/shared/api';
import type { Post, PostsPage } from '../model/types';

const PAGE_SIZE = 12;
const FEED_PAGE_SIZE = 10;

export const postApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPost: build.query<Post, string>({
      query: (postId) => `/posts/${postId}`,
      transformResponse: (response: { post: Post }) => response.post,
      providesTags: (_result, _error, postId) => [{ type: 'Post', id: postId }],
    }),
    getUserPosts: build.infiniteQuery<PostsPage, string, string | null>({
      infiniteQueryOptions: {
        initialPageParam: null,
        getNextPageParam: (lastPage) => lastPage.nextCursor,
      },
      query: ({ queryArg: username, pageParam: cursor }) => ({
        url: `/users/${encodeURIComponent(username)}/posts`,
        params: cursor ? { limit: PAGE_SIZE, cursor } : { limit: PAGE_SIZE },
      }),
      providesTags: (_result, _error, username) => [{ type: 'UserPosts', id: username }],
    }),
    getFeed: build.infiniteQuery<PostsPage, void, string | null>({
      infiniteQueryOptions: {
        initialPageParam: null,
        getNextPageParam: (lastPage) => lastPage.nextCursor,
      },
      query: ({ pageParam: cursor }) => ({
        url: '/posts/feed',
        params: cursor ? { limit: FEED_PAGE_SIZE, cursor } : { limit: FEED_PAGE_SIZE },
      }),
      providesTags: ['Feed'],
    }),
  }),
});

export const { useGetPostQuery, useGetUserPostsInfiniteQuery, useGetFeedInfiniteQuery } = postApi;
