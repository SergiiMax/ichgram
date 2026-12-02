import { generatePath, Link } from 'react-router';
import { useGetUserPostsInfiniteQuery } from '@/entities/post';
import { ROUTES } from '@/shared/config';
import { useInfiniteScroll } from '@/shared/lib';
import { Spinner } from '@/shared/ui';
import { useDispatch } from 'react-redux';
import type { MouseEvent } from 'react';
import { postModalOpened } from '@/shared/model';

interface PostsGridProps {
  username: string;
}

export function PostsGrid({ username }: PostsGridProps) {
  const dispatch = useDispatch();
  const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useGetUserPostsInfiniteQuery(username);
  const sentinelRef = useInfiniteScroll(fetchNextPage, hasNextPage && !isFetchingNextPage);

  const openInModal = (event: MouseEvent<HTMLAnchorElement>, postId: string) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    dispatch(postModalOpened(postId));
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <Spinner />
      </div>
    );
  }

  const posts = data?.pages.flatMap((page) => page.posts) ?? [];

  if (posts.length === 0) {
    return <p className="py-16 text-center text-sm text-secondary">No posts yet</p>;
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-1">
        {posts.map((post) => (
          <Link
            key={post.id}
            to={generatePath(ROUTES.post, { postId: post.id })}
            className="aspect-square overflow-hidden"
            style={{ backgroundColor: post.image.dominantColor }}
            onClick={(event) => openInModal(event, post.id)}
          >
            <img
              src={post.image.small}
              alt={post.caption || `Post by ${post.author.username}`}
              loading="lazy"
              className="size-full object-cover transition-opacity hover:opacity-90"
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
