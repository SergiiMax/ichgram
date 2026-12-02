import type { Comment } from '@/entities/comment';
import { baseApi } from '@/shared/api';

interface AddCommentArgs {
  postId: string;
  text: string;
}

export const addCommentApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    addComment: build.mutation<Comment, AddCommentArgs>({
      query: ({ postId, text }) => ({
        url: `/posts/${postId}/comments`,
        method: 'POST',
        body: { text },
      }),
      transformResponse: (response: { comment: Comment }) => response.comment,
      invalidatesTags: (result, _error, { postId }) =>
        result
          ? [
              { type: 'Comments', id: postId },
              { type: 'Post', id: postId },
            ]
          : [],
    }),
  }),
});

export const { useAddCommentMutation } = addCommentApi;
