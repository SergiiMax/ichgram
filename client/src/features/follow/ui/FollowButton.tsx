import { Button } from '@/shared/ui';
import { useToggleFollowMutation } from '../api/followApi';

interface FollowButtonProps {
  username: string;
  isFollowing: boolean;
  className?: string;
}

export function FollowButton({ username, isFollowing, className }: FollowButtonProps) {
  const [toggleFollow, { isLoading }] = useToggleFollowMutation();

  return (
    <Button
      variant={isFollowing ? 'secondary' : 'primary'}
      disabled={isLoading}
      onClick={() => toggleFollow({ username, follow: !isFollowing })}
      className={className}
    >
      {isFollowing ? 'Following' : 'Follow'}
    </Button>
  );
}
