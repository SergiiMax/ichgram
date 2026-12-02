import { commentLikeIcon, likeActiveIcon } from '@/shared/assets';
import { useToggleLikeCommentMutation } from '../api/likeCommentApi';

interface CommentLikeButtonProps {
  commentId: string;
  postId: string;
  isLiked: boolean;
}

export function CommentLikeButton({ commentId, postId, isLiked }: CommentLikeButtonProps) {
  const [toggleLike, { isLoading }] = useToggleLikeCommentMutation();

  return (
    <button
      type="button"
      onClick={() => toggleLike({ commentId, postId, like: !isLiked })}
      disabled={isLoading}
      aria-label={isLiked ? 'Unlike comment' : 'Like comment'}
      aria-pressed={isLiked}
      className="shrink-0 self-start p-1 transition-transform hover:opacity-60 active:scale-90"
    >
      <img src={isLiked ? likeActiveIcon : commentLikeIcon} alt="" width={12} height={12} />
    </button>
  );
}
