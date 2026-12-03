import { baseApi } from '@/shared/api';
import type { FollowListArgs, FollowListPage, Profile, UserPreview } from '../model/types';

const FOLLOW_LIST_PAGE_SIZE = 20;

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProfile: build.query<Profile, string>({
      query: (username) => `/users/${encodeURIComponent(username)}`,
      transformResponse: (response: { user: Profile }) => response.user,
      providesTags: (result, _error, username) =>
        result?.isMe
          ? [{ type: 'Profile', id: username }, 'Me']
          : [{ type: 'Profile', id: username }],
    }),
    getFollowList: build.infiniteQuery<FollowListPage, FollowListArgs, string | null>({
      infiniteQueryOptions: {
        initialPageParam: null,
        getNextPageParam: (lastPage) => lastPage.nextCursor,
      },
      query: ({ queryArg: { username, type }, pageParam: cursor }) => ({
        url: `/users/${encodeURIComponent(username)}/${type}`,
        params: cursor
          ? { limit: FOLLOW_LIST_PAGE_SIZE, cursor }
          : { limit: FOLLOW_LIST_PAGE_SIZE },
      }),
      providesTags: ['FollowList'],
    }),
    searchUsers: build.query<UserPreview[], string>({
      query: (q) => ({ url: '/users/search', params: { q } }),
      transformResponse: (response: { users: UserPreview[] }) => response.users,
    }),
  }),
});

export const { useGetProfileQuery, useGetFollowListInfiniteQuery, useSearchUsersQuery } = userApi;
