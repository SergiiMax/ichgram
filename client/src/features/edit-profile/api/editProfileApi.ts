import type { CurrentUser } from '@/entities/viewer';
import { baseApi } from '@/shared/api';

export const editProfileApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    updateAvatar: build.mutation<CurrentUser, FormData>({
      query: (body) => ({ url: '/users/me/avatar', method: 'PATCH', body }),
      transformResponse: (response: { user: CurrentUser }) => response.user,
      invalidatesTags: (result) => (result ? ['Me'] : []),
    }),
  }),
});

export const { useUpdateAvatarMutation } = editProfileApi;
