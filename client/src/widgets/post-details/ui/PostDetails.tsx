import { CommentItem, useGetCommentsInfiniteQuery } from '@/entities/comment';
import { useGetPostQuery } from '@/entities/post';
import { useGetMeQuery } from '@/entities/viewer';
import { AddCommentForm, type AddCommentFormHandle } from '@/features/add-comment';
import { DeleteCommentButton } from '@/features/delete-comment';
import { CommentLikeButton } from '@/features/like-comment';
import { LikeButton } from '@/features/like-post';
import { PostMenu } from '@/features/manage-post';
import { getErrorCode } from '@/shared/api';
import { postCommentIcon } from '@/shared/assets';
import { ROUTES } from '@/shared/config';
import { formatCount, formatTimeAgo, useInfiniteScroll } from '@/shared/lib';
import { Avatar, Spinner } from '@/shared/ui';
import { useRef } from 'react';
import { generatePath, Link } from 'react-router';

interface PostDetailsProps {
  postId: string;
  onNavigate?: () => void;
}

export function PostDetails({ postId, onNavigate }: PostDetailsProps) {
  const { data: me } = useGetMeQuery();
  const {
    data: post,
    isLoading,
    error,
  } = useGetPostQuery(postId, {
    refetchOnMountOrArgChange: true,
  });
  const {
    data: commentsData,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useGetCommentsInfiniteQuery(postId, { refetchOnMountOrArgChange: true });
  const sentinelRef = useInfiniteScroll(fetchNextPage, hasNextPage && !isFetchingNextPage);
  const commentFormRef = useRef<AddCommentFormHandle>(null);

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    );
  }

  if (!post) {
    const notFound = getErrorCode(error) === 'POST_NOT_FOUND';
    return (
      <p className="py-16 text-center text-base font-semibold">
        {notFound ? "Sorry, this post isn't available." : 'Something went wrong.'}
      </p>
    );
  }

  const comments = commentsData?.pages.flatMap((page) => page.comments) ?? [];
  const authorPath = generatePath(ROUTES.profile, { username: post.author.username });
  const isPostAuthor = me?.id === post.author.id;

  return (
    <article className="flex flex-col bg-white md:h-164 md:flex-row">
      <div
        className="flex items-center justify-center md:w-3/5"
        style={{ backgroundColor: post.image.dominantColor }}
      >
        <img
          src={post.image.medium}
          alt={post.caption || `Post by ${post.author.username}`}
          width={post.image.width}
          height={post.image.height}
          className="max-h-[70dvh] w-full object-contain md:h-full md:max-h-none"
        />
      </div>

      <div className="flex min-h-0 flex-col md:w-2/5 md:border-l md:border-border">
        <header className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Link to={authorPath} onClick={onNavigate}>
            <Avatar src={post.author.avatarUrl} username={post.author.username} size={32} />
          </Link>
          <Link to={authorPath} onClick={onNavigate} className="font-semibold">
            {post.author.username}
          </Link>
          <PostMenu postId={post.id} authorUsername={post.author.username} isOwner={isPostAuthor} />
        </header>

        <div className="flex-1 overflow-y-auto p-4">
          {post.caption && (
            <div className="mb-4 flex gap-3">
              <Link to={authorPath} onClick={onNavigate} className="shrink-0">
                <Avatar src={post.author.avatarUrl} username={post.author.username} size={32} />
              </Link>
              <div className="min-w-0">
                <p className="wrap-break-word whitespace-pre-line">
                  <Link to={authorPath} onClick={onNavigate} className="mr-1 font-semibold">
                    {post.author.username}
                  </Link>
                  {post.caption}
                </p>
                <time dateTime={post.createdAt} className="mt-1 block text-xs text-secondary">
                  {formatTimeAgo(post.createdAt)}
                </time>
              </div>
            </div>
          )}

          <ul className="flex flex-col gap-4">
            {comments.map((comment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                onNavigate={onNavigate}
                action={
                  <CommentLikeButton
                    commentId={comment.id}
                    postId={post.id}
                    isLiked={comment.isLiked}
                  />
                }
                footer={
                  (isPostAuthor || me?.id === comment.author.id) && (
                    <DeleteCommentButton commentId={comment.id} postId={post.id} />
                  )
                }
              />
            ))}
          </ul>
          <div ref={sentinelRef} aria-hidden="true" />
          {isFetchingNextPage && (
            <div className="flex justify-center py-4">
              <Spinner />
            </div>
          )}
        </div>

        <footer className="border-t border-border px-4 py-3">
          <div className="mb-2 flex gap-4">
            <LikeButton postId={post.id} isLiked={post.isLiked} />
            <button
              type="button"
              onClick={() => commentFormRef.current?.focus()}
              aria-label="Comment"
              className="hover:opacity-60"
            >
              <img src={postCommentIcon} alt="" width={24} height={24} />
            </button>
          </div>

          <p className="font-semibold">{formatCount(post.likesCount)} likes</p>
          <time dateTime={post.createdAt} className="text-xs text-secondary">
            {formatTimeAgo(post.createdAt)}
          </time>
        </footer>
        <AddCommentForm postId={post.id} ref={commentFormRef} />
      </div>
    </article>
  );
}
