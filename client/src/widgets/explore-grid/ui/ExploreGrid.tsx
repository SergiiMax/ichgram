import type { MouseEvent } from 'react';
import { useDispatch } from 'react-redux';
import { generatePath, Link } from 'react-router';
import { useGetExploreInfiniteQuery } from '@/entities/post';
import { ROUTES } from '@/shared/config';
import { cn, useInfiniteScroll } from '@/shared/lib';
import { postModalOpened } from '@/shared/model';
import { Spinner } from '@/shared/ui';
import { arrangeMosaic } from '../model/arrangeMosaic';

export function ExploreGrid() {
  const dispatch = useDispatch();
  const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useGetExploreInfiniteQuery(undefined, { refetchOnFocus: false, refetchOnReconnect: false });
  const sentinelRef = useInfiniteScroll(fetchNextPage, hasNextPage && !isFetchingNextPage);

  const openInModal = (event: MouseEvent<HTMLAnchorElement>, postId: string) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    dispatch(postModalOpened(postId));
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    );
  }

  const tiles = arrangeMosaic(data?.pages.flatMap((page) => page.posts) ?? []);

  if (tiles.length === 0) {
    return <p className="py-16 text-center text-secondary">No posts to explore yet</p>;
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-1">
        {tiles.map(({ post, isTall }) => (
          <Link
            key={post.id}
            to={generatePath(ROUTES.post, { postId: post.id })}
            onClick={(event) => openInModal(event, post.id)}
            className={cn('relative overflow-hidden', isTall ? 'row-span-2' : 'aspect-square')}
            style={{ backgroundColor: post.image.dominantColor }}
          >
            <img
              src={post.image.small}
              srcSet={`${post.image.small} 480w, ${post.image.medium} 1080w`}
              sizes="(min-width: 1024px) 320px, 33vw"
              alt={post.caption || `Post by ${post.author.username}`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover transition-opacity hover:opacity-90"
            />
          </Link>
        ))}
      </div>
      <div ref={sentinelRef} aria-hidden="true" />
      {isFetchingNextPage && (
        <div className="flex justify-center py-6">
          <Spinner />
        </div>
      )}
    </>
  );
}
