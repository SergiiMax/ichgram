import { baseApi } from '@/shared/api';
import type { ExplorePage, Post, PostsPage } from '../model/types';

const PAGE_SIZE = 12;
const FEED_PAGE_SIZE = 10;
const EXPLORE_PAGE_SIZE = 25;
const EXPLORE_MAX_SEEN = 200;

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
    getExplore: build.infiniteQuery<ExplorePage, void, string[]>({
      infiniteQueryOptions: {
        initialPageParam: [],
        getNextPageParam: (lastPage, _allPages, lastPageParam) => {
          if (lastPage.posts.length < EXPLORE_PAGE_SIZE) return undefined;
          const seen = [...lastPageParam, ...lastPage.posts.map((post) => post.id)];
          return seen.length > EXPLORE_MAX_SEEN ? undefined : seen;
        },
      },
      query: ({ pageParam: seen }) => ({
        url: '/posts/explore',
        params:
          seen.length > 0
            ? { limit: EXPLORE_PAGE_SIZE, exclude: seen.join(',') }
            : { limit: EXPLORE_PAGE_SIZE },
      }),
      keepUnusedDataFor: 0,
    }),
  }),
});

export const {
  useGetPostQuery,
  useGetUserPostsInfiniteQuery,
  useGetFeedInfiniteQuery,
  useGetExploreInfiniteQuery,
} = postApi;
