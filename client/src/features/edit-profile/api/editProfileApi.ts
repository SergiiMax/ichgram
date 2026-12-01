import type { CurrentUser } from '@/entities/viewer';
import { baseApi } from '@/shared/api';
import type { EditProfileValues } from '../model/editProfileSchema';

export const editProfileApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    updateProfile: build.mutation<CurrentUser, EditProfileValues>({
      query: (body) => ({ url: '/users/me', method: 'PATCH', body }),
      transformResponse: (response: { user: CurrentUser }) => response.user,
      invalidatesTags: (result) => (result ? ['Me'] : []),
    }),
    updateAvatar: build.mutation<CurrentUser, FormData>({
      query: (body) => ({ url: '/users/me/avatar', method: 'PATCH', body }),
      transformResponse: (response: { user: CurrentUser }) => response.user,
      invalidatesTags: (result) => (result ? ['Me'] : []),
    }),
  }),
});

export const { useUpdateProfileMutation, useUpdateAvatarMutation } = editProfileApi;
