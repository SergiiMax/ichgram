import type { Post } from '@/entities/post';
import { baseApi } from '@/shared/api';

export const createPostApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createPost: build.mutation<Post, FormData>({
      query: (body) => ({ url: '/posts', method: 'POST', body }),
      transformResponse: (response: { post: Post }) => response.post,
      invalidatesTags: (result) =>
        result ? [{ type: 'UserPosts', id: result.author.username }, 'Me', 'Feed'] : [],
    }),
  }),
});

export const { useCreatePostMutation } = createPostApi;
