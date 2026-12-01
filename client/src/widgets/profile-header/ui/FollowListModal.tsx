import { useGetFollowListInfiniteQuery, UserRow, type FollowListType } from '@/entities/user';
import { useGetMeQuery } from '@/entities/viewer';
import { FollowButton } from '@/features/follow';
import { useInfiniteScroll } from '@/shared/lib';
import { Modal, Spinner } from '@/shared/ui';

interface FollowListModalProps {
  username: string;
  type: FollowListType;
  onClose: () => void;
}

const TITLES: Record<FollowListType, string> = {
  followers: 'Followers',
  following: 'Following',
};

const EMPTY_TEXT: Record<FollowListType, string> = {
  followers: 'No followers yet',
  following: 'Not following anyone yet',
};

export function FollowListModal({ username, type, onClose }: FollowListModalProps) {
  const { data: me } = useGetMeQuery();
  const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useGetFollowListInfiniteQuery({ username, type });
  const sentinelRef = useInfiniteScroll(fetchNextPage, hasNextPage && !isFetchingNextPage);

  const users = data?.pages.flatMap((page) => page.users) ?? [];

  return (
    <Modal title={TITLES[type]} onClose={onClose}>
      {isLoading && (
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      )}
      {!isLoading && users.length === 0 && (
        <p className="py-10 text-center text-secondary">{EMPTY_TEXT[type]}</p>
      )}
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <UserRow
              user={user}
              onNavigate={onClose}
              action={
                user.id !== me?.id && (
                  <FollowButton username={user.username} isFollowing={user.isFollowing} />
                )
              }
            />
          </li>
        ))}
      </ul>
      <div ref={sentinelRef} aria-hidden="true" />
      {isFetchingNextPage && (
        <div className="flex justify-center py-4">
          <Spinner />
        </div>
      )}
    </Modal>
  );
}
