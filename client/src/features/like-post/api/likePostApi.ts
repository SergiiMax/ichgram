import { postApi, type Post } from '@/entities/post';
import { baseApi } from '@/shared/api';

interface ToggleLikeArgs {
  postId: string;
  like: boolean;
}

interface LikeResult {
  liked: boolean;
  likesCount: number;
}

function applyLike(post: Post, like: boolean) {
  post.isLiked = like;
  post.likesCount += like ? 1 : -1;
}

export const likePostApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    toggleLikePost: build.mutation<LikeResult, ToggleLikeArgs>({
      query: ({ postId, like }) => ({
        url: `/posts/${postId}/like`,
        method: like ? 'POST' : 'DELETE',
      }),
      async onQueryStarted({ postId, like }, { dispatch, getState, queryFulfilled }) {
        const patches = [
          dispatch(
            postApi.util.updateQueryData('getPost', postId, (draft) => applyLike(draft, like)),
          ),
          dispatch(
            postApi.util.updateQueryData('getFeed', undefined, (draft) => {
              const post = draft.pages
                .flatMap((page) => page.posts)
                .find((item) => item.id === postId);
              if (post) applyLike(post, like);
            }),
          ),
          ...postApi.util.selectCachedArgsForQuery(getState(), 'getUserPosts').map((username) =>
            dispatch(
              postApi.util.updateQueryData('getUserPosts', username, (draft) => {
                for (const page of draft.pages) {
                  const post = page.posts.find((item) => item.id === postId);
                  if (post) applyLike(post, like);
                }
              }),
            ),
          ),
        ];

        try {
          const { data } = await queryFulfilled;
          dispatch(
            postApi.util.updateQueryData('getPost', postId, (draft) => {
              draft.isLiked = data.liked;
              draft.likesCount = data.likesCount;
            }),
          );
        } catch {
          patches.forEach((patch) => patch.undo());
        }
      },
    }),
  }),
});

export const { useToggleLikePostMutation } = likePostApi;
