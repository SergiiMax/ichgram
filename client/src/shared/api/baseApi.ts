import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseQueryWithReauth';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  refetchOnFocus: true,
  refetchOnReconnect: true,
  tagTypes: [
    'Me',
    'Profile',
    'UserPosts',
    'FollowList',
    'Post',
    'Comments',
    'Feed',
    'Notifications',
    'UnreadCount',
    'Conversations',
  ],
  endpoints: () => ({}),
});
