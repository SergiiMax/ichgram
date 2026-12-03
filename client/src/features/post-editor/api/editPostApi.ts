import type { Post } from '@/entities/post';
import { baseApi } from '@/shared/api';

interface UpdatePostArgs {
  postId: string;
  body: FormData;
}

export const editPostApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    updatePost: build.mutation<Post, UpdatePostArgs>({
      query: ({ postId, body }) => ({ url: `/posts/${postId}`, method: 'PATCH', body }),
      transformResponse: (response: { post: Post }) => response.post,
      invalidatesTags: (result, _error, { postId }) =>
        result
          ? [
              { type: 'Post', id: postId },
              { type: 'UserPosts', id: result.author.username },
              'Feed',
            ]
          : [],
    }),
  }),
});

export const { useUpdatePostMutation } = editPostApi;
