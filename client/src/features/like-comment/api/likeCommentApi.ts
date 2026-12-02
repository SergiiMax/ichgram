import { commentApi } from '@/entities/comment';
import { baseApi } from '@/shared/api';

interface ToggleLikeCommentArgs {
  commentId: string;
  postId: string;
  like: boolean;
}

interface LikeResult {
  liked: boolean;
  likesCount: number;
}

export const likeCommentApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    toggleLikeComment: build.mutation<LikeResult, ToggleLikeCommentArgs>({
      query: ({ commentId, like }) => ({
        url: `/comments/${commentId}/like`,
        method: like ? 'POST' : 'DELETE',
      }),
      async onQueryStarted({ commentId, postId, like }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          commentApi.util.updateQueryData('getComments', postId, (draft) => {
            const comment = draft.pages
              .flatMap((page) => page.comments)
              .find((item) => item.id === commentId);
            if (comment) {
              comment.isLiked = like;
              comment.likesCount += like ? 1 : -1;
            }
          }),
        );

        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
    }),
  }),
});

export const { useToggleLikeCommentMutation } = likeCommentApi;
