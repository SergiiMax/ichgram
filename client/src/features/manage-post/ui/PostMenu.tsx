import { moreIcon } from '@/shared/assets';
import { useState } from 'react';
import { PostMenuDialog } from './PostMenuDialog';

interface PostMenuProps {
  postId: string;
  authorUsername: string;
  isOwner: boolean;
}

export function PostMenu({ postId, authorUsername, isOwner }: PostMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="More options"
        className="ml-auto hover:opacity-60"
      >
        <img src={moreIcon} alt="" width={24} height={24} />
      </button>
      {isOpen && (
        <PostMenuDialog
          postId={postId}
          authorUsername={authorUsername}
          isOwner={isOwner}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
