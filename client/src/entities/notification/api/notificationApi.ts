import { baseApi } from '@/shared/api';
import type { NotificationsPage } from '../model/types';

const PAGE_SIZE = 20;

export const notificationApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getNotifications: build.infiniteQuery<NotificationsPage, void, string | null>({
      infiniteQueryOptions: {
        initialPageParam: null,
        getNextPageParam: (lastPage) => lastPage.nextCursor,
      },
      query: ({ pageParam: cursor }) => ({
        url: '/notifications',
        params: cursor ? { limit: PAGE_SIZE, cursor } : { limit: PAGE_SIZE },
      }),
      providesTags: ['Notifications'],
    }),
    getUnreadCount: build.query<number, void>({
      query: () => '/notifications/unread-count',
      transformResponse: (response: { count: number }) => response.count,
      providesTags: ['UnreadCount'],
    }),
    markAllRead: build.mutation<void, void>({
      query: () => ({ url: '/notifications/read', method: 'PATCH' }),
      invalidatesTags: (_result, error) => (error ? [] : ['UnreadCount']),
    }),
  }),
});

export const { useGetNotificationsInfiniteQuery, useGetUnreadCountQuery, useMarkAllReadMutation } =
  notificationApi;
