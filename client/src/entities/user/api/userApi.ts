import { baseApi } from '@/shared/api';
import type { Profile } from '../model/types';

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
  }),
});

export const { useGetProfileQuery } = userApi;
