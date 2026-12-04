import { postApi } from '@/entities/post';
import { userApi } from '@/entities/user';
import { baseApi } from '@/shared/api';
import { notificationApi } from '@/entities/notification';

interface ToggleFollowArgs {
  username: string;
  follow: boolean;
}

interface FollowResult {
  isFollowing: boolean;
  followersCount: number;
}

export const followApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    toggleFollow: build.mutation<FollowResult, ToggleFollowArgs>({
      query: ({ username, follow }) => ({
        url: `/users/${encodeURIComponent(username)}/follow`,
        method: follow ? 'POST' : 'DELETE',
      }),
      async onQueryStarted({ username, follow }, { dispatch, getState, queryFulfilled }) {
        const listPatches = userApi.util
          .selectCachedArgsForQuery(getState(), 'getFollowList')
          .map((args) =>
            dispatch(
              userApi.util.updateQueryData('getFollowList', args, (draft) => {
                for (const page of draft.pages) {
                  const user = page.users.find((item) => item.username === username);
                  if (user) user.isFollowing = follow;
                }
              }),
            ),
          );

        const feedPatch = dispatch(
          postApi.util.updateQueryData('getFeed', undefined, (draft) => {
            for (const post of draft.pages.flatMap((page) => page.posts)) {
              if (post.author.username === username) post.author.isFollowing = follow;
            }
          }),
        );

        const notificationsPatch = dispatch(
          notificationApi.util.updateQueryData('getNotifications', undefined, (draft) => {
            for (const notification of draft.pages.flatMap((page) => page.notifications)) {
              if (notification.sender.username === username) {
                notification.sender.isFollowing = follow;
              }
            }
          }),
        );

        const patch = dispatch(
          userApi.util.updateQueryData('getProfile', username, (draft) => {
            draft.isFollowing = follow;
            draft.followersCount += follow ? 1 : -1;
          }),
        );
        try {
          const { data } = await queryFulfilled;
          dispatch(
            userApi.util.updateQueryData('getProfile', username, (draft) => {
              draft.isFollowing = data.isFollowing;
              draft.followersCount = data.followersCount;
            }),
          );
        } catch {
          patch.undo();
          listPatches.forEach((listPatch) => listPatch.undo());
          feedPatch.undo();
          notificationsPatch.undo();
        }
      },
      invalidatesTags: (result) => (result ? ['Me', 'Feed'] : []),
    }),
  }),
});

export const { useToggleFollowMutation } = followApi;
