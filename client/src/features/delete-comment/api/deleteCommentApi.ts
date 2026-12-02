import { baseApi } from '@/shared/api';

interface DeleteCommentArgs {
  commentId: string;
  postId: string;
}

export const deleteCommentApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    deleteComment: build.mutation<void, DeleteCommentArgs>({
      query: ({ commentId }) => ({ url: `/comments/${commentId}`, method: 'DELETE' }),
      invalidatesTags: (_result, error, { postId }) =>
        error
          ? []
          : [
              { type: 'Comments', id: postId },
              { type: 'Post', id: postId },
            ],
    }),
  }),
});

export const { useDeleteCommentMutation } = deleteCommentApi;
