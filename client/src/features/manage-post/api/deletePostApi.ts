import { baseApi } from '@/shared/api';

interface DeletePostArgs {
  postId: string;
  username: string;
}

export const deletePostApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    deletePost: build.mutation<void, DeletePostArgs>({
      query: ({ postId }) => ({ url: `/posts/${postId}`, method: 'DELETE' }),
      invalidatesTags: (_result, error, { username }) =>
        error ? [] : [{ type: 'UserPosts', id: username }, 'Me', 'Feed'],
    }),
  }),
});

export const { useDeletePostMutation } = deletePostApi;
