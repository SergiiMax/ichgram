import { likeActiveIcon, postLikeIcon } from '@/shared/assets';
import { useToggleLikePostMutation } from '../api/likePostApi';

interface LikeButtonProps {
  postId: string;
  isLiked: boolean;
}

export function LikeButton({ postId, isLiked }: LikeButtonProps) {
  const [toggleLike, { isLoading }] = useToggleLikePostMutation();

  return (
    <button
      type="button"
      onClick={() => toggleLike({ postId, like: !isLiked })}
      disabled={isLoading}
      aria-label={isLiked ? 'Unlike' : 'Like'}
      aria-pressed={isLiked}
      className="transition-transform hover:opacity-60 active:scale-90"
    >
      <img src={isLiked ? likeActiveIcon : postLikeIcon} alt="" width={24} height={24} />
    </button>
  );
}
