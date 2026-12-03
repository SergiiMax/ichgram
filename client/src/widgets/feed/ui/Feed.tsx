import { Link } from 'react-router';
import { useGetFeedInfiniteQuery } from '@/entities/post';
import { ROUTES } from '@/shared/config';
import { useInfiniteScroll } from '@/shared/lib';
import { Spinner } from '@/shared/ui';
import { FeedPostCard } from './FeedPostCard';
import { FeedEnd } from './FeedEnd';

export function Feed() {
  const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useGetFeedInfiniteQuery();
  const sentinelRef = useInfiniteScroll(fetchNextPage, hasNextPage && !isFetchingNextPage);

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    );
  }

  const posts = data?.pages.flatMap((page) => page.posts) ?? [];

  if (posts.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-base font-semibold">No posts yet</p>
        <p className="mt-1 text-secondary">
          Follow people to see their posts here.{' '}
          <Link to={ROUTES.explore} className="font-semibold text-link">
            Explore
          </Link>
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mx-auto grid max-w-118 gap-x-10 gap-y-6 xl:max-w-none xl:grid-cols-2">
        {posts.map((post, index) => (
          <FeedPostCard key={post.id} post={post} isPriority={index < 2} />
        ))}
      </div>
      <div ref={sentinelRef} aria-hidden="true" />
      {isFetchingNextPage && (
        <div className="flex justify-center py-6">
          <Spinner />
        </div>
      )}
      {!hasNextPage && <FeedEnd />}
    </>
  );
}
