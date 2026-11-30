import { baseApi } from '@/shared/api';
import type { Profile } from '../model/types';

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProfile: build.query<Profile, string>({
      query: (username) => `/users/${encodeURIComponent(username)}`,
      transformResponse: (response: { user: Profile }) => response.user,
      providesTags: (_result, _error, username) => [{ type: 'Profile', id: username }],
    }),
  }),
});

export const { useGetProfileQuery } = userApi;
