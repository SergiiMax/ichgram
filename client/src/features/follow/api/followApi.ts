import { userApi } from '@/entities/user';
import { baseApi } from '@/shared/api';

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
      async onQueryStarted({ username, follow }, { dispatch, queryFulfilled }) {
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
        }
      },
      invalidatesTags: (result) => (result ? ['Me'] : []),
    }),
  }),
});

export const { useToggleFollowMutation } = followApi;
