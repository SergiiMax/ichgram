import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import {
  NotificationItem,
  useGetNotificationsInfiniteQuery,
  useMarkAllReadMutation,
  type Notification,
} from '@/entities/notification';
import { FollowButton } from '@/features/follow';
import { useInfiniteScroll } from '@/shared/lib';
import { postModalOpened } from '@/shared/model';
import { Spinner } from '@/shared/ui';

export function NotificationsList() {
  const dispatch = useDispatch();
  const { data, isLoading, isFetching, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useGetNotificationsInfiniteQuery(undefined, { refetchOnMountOrArgChange: true });
  const [markAllRead] = useMarkAllReadMutation();
  const sentinelRef = useInfiniteScroll(fetchNextPage, hasNextPage && !isFetchingNextPage);
  const markedIdRef = useRef<string | null>(null);
  const notifications = data?.pages.flatMap((page) => page.notifications) ?? [];
  const newestUnreadId = notifications.find((notification) => !notification.read)?.id ?? null;

  useEffect(() => {
    if (isFetching || !newestUnreadId || newestUnreadId === markedIdRef.current) return;
    markedIdRef.current = newestUnreadId;
    void markAllRead();
  }, [isFetching, newestUnreadId, markAllRead]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <Spinner />
      </div>
    );
  }

  if (notifications.length === 0) {
    return <p className="py-10 text-center text-secondary">No notifications yet.</p>;
  }

  const renderAction = (notification: Notification) => {
    if (notification.type === 'follow') {
      return (
        <FollowButton
          username={notification.sender.username}
          isFollowing={notification.sender.isFollowing}
          className="shrink-0"
        />
      );
    }
    if (!notification.post) return null;
    const { post } = notification;
    return (
      <button
        type="button"
        onClick={() => dispatch(postModalOpened(post.id))}
        aria-label="Open post"
        className="shrink-0"
      >
        <img
          src={post.imageUrl}
          alt=""
          width={44}
          height={44}
          className="size-11 rounded-md object-cover"
        />
      </button>
    );
  };

  const sections = [
    { title: 'New', items: notifications.filter((notification) => !notification.read) },
    { title: 'Earlier', items: notifications.filter((notification) => notification.read) },
  ];

  return (
    <>
      {sections.map(
        (section) =>
          section.items.length > 0 && (
            <section key={section.title} className="mb-4">
              <h3 className="mb-2 px-4 text-base font-semibold md:px-6">{section.title}</h3>
              <ul>
                {section.items.map((notification) => (
                  <NotificationItem
                    key={notification.id}
                    notification={notification}
                    action={renderAction(notification)}
                  />
                ))}
              </ul>
            </section>
          ),
      )}
      <div ref={sentinelRef} aria-hidden="true" />
      {isFetchingNextPage && (
        <div className="flex justify-center py-4">
          <Spinner />
        </div>
      )}
    </>
  );
}
