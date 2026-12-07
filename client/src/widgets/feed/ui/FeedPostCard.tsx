import { useDispatch } from 'react-redux';
import { generatePath, Link } from 'react-router';
import type { Post } from '@/entities/post';
import { ProfileAvatar } from '@/entities/user';
import { LikeButton } from '@/features/like-post';
import { postCommentIcon } from '@/shared/assets';
import { ROUTES } from '@/shared/config';
import { formatCount, formatTimeAgo } from '@/shared/lib';
import { postModalOpened } from '@/shared/model';
import { useGetMeQuery } from '@/entities/viewer';
import { FollowButton } from '@/features/follow';

const MIN_RATIO = 4 / 5;
const MAX_RATIO = 1.91;

interface FeedPostCardProps {
  post: Post;
  isPriority?: boolean;
}

export function FeedPostCard({ post, isPriority = false }: FeedPostCardProps) {
  const dispatch = useDispatch();
  const { data: me } = useGetMeQuery();
  const authorPath = generatePath(ROUTES.profile, { username: post.author.username });
  const ratio = Math.min(Math.max(post.image.width / post.image.height, MIN_RATIO), MAX_RATIO);
  const openPost = () => dispatch(postModalOpened(post.id));
  const canFollow = me?.id !== post.author.id && post.author.isFollowing === false;

  return (
    <article className="flex flex-col border-b border-border pb-6">
      <header className="flex items-center gap-2 pb-3">
        <Link to={authorPath}>
          <ProfileAvatar src={post.author.avatarUrl} username={post.author.username} size={28} />
        </Link>
        <Link to={authorPath} className="font-semibold">
          {post.author.username}
        </Link>
        <span className="text-secondary">•</span>
        <time dateTime={post.createdAt} className="text-secondary">
          {formatTimeAgo(post.createdAt)}
        </time>
        {canFollow && (
          <>
            <span className="text-secondary">•</span>
            <FollowButton
              username={post.author.username}
              isFollowing={false}
              className="h-auto bg-transparent px-0 text-primary hover:bg-transparent hover:text-primary-hover"
            />
          </>
        )}
      </header>
      <div className="flex flex-1 items-center">
        <button
          type="button"
          onClick={openPost}
          aria-label={`Open post by ${post.author.username}`}
          className="block w-full overflow-hidden rounded border border-border"
          style={{ aspectRatio: ratio, backgroundColor: post.image.dominantColor }}
        >
          <img
            src={post.image.medium}
            srcSet={`${post.image.small} 480w, ${post.image.medium} 1080w, ${post.image.large} 1440w`}
            sizes="(min-width: 1280px) 404px, (min-width: 480px) 470px, 100vw"
            alt={post.caption || `Post by ${post.author.username}`}
            width={post.image.width}
            height={post.image.height}
            loading={isPriority ? 'eager' : 'lazy'}
            fetchPriority={isPriority ? 'high' : 'auto'}
            decoding="async"
            className="size-full object-cover"
          />
        </button>
      </div>
      <div>
        <div className="mt-3 flex gap-4">
          <LikeButton postId={post.id} isLiked={post.isLiked} />
          <button
            type="button"
            onClick={openPost}
            aria-label="Comment"
            className="hover:opacity-60"
          >
            <img src={postCommentIcon} alt="" width={24} height={24} />
          </button>
        </div>

        <p className="mt-2 font-semibold">{formatCount(post.likesCount)} likes</p>

        {post.caption && (
          <p className="mt-1 line-clamp-2 wrap-break-word">
            <Link to={authorPath} className="mr-1 font-semibold">
              {post.author.username}
            </Link>
            {post.caption}
          </p>
        )}

        {post.commentsCount > 0 && (
          <button type="button" onClick={openPost} className="mt-1 text-secondary">
            View all comments ({formatCount(post.commentsCount)})
          </button>
        )}
      </div>
    </article>
  );
}
