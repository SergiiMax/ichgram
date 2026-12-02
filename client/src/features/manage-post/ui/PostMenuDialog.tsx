import { generatePath, Link, useNavigate } from 'react-router';
import { useDeletePostMutation } from '../api/deletePostApi';
import { useState } from 'react';
import { ROUTES } from '@/shared/config';
import { getErrorMessage } from '@/shared/api';
import { Modal } from '@/shared/ui';
import { cn } from '@/shared/lib';
import { useDispatch } from 'react-redux';
import { editPostOpened } from '@/shared/model';

const ITEM_CLASSES = 'block w-full border-t border-border py-3.5 text-center first:border-t-0';

interface PostMenuDialogProps {
  postId: string;
  authorUsername: string;
  isOwner: boolean;
  onClose: () => void;
}

export function PostMenuDialog({ postId, authorUsername, isOwner, onClose }: PostMenuDialogProps) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [deletePost, { isLoading }] = useDeletePostMutation();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const postPath = generatePath(ROUTES.post, { postId });

  const handleCopy = async () => {
    await navigator.clipboard.writeText(new URL(postPath, window.location.origin).href);
    setIsCopied(true);
  };

  const handleEdit = () => {
    dispatch(editPostOpened(postId));
    onClose();
  };

  const handleDelete = async () => {
    try {
      await deletePost({ postId, username: authorUsername }).unwrap();
      navigate(generatePath(ROUTES.profile, { username: authorUsername }));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <Modal title={isConfirming ? 'Delete post?' : 'Post options'} hideHeader onClose={onClose}>
      {isConfirming ? (
        <>
          <div className="px-6 pt-6 pb-4 text-center">
            <h2 className="text-lg font-semibold">Delete post?</h2>
            <p className="mt-1 text-secondary">Are you sure you want to delete this post?</p>
            {error && <p className="mt-2 text-xs text-error">{error}</p>}
          </div>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isLoading}
            className={cn(ITEM_CLASSES, 'font-semibold text-error disabled:opacity-50')}
          >
            {isLoading ? 'Deleting...' : 'Delete'}
          </button>
        </>
      ) : (
        <>
          {isOwner && (
            <>
              <button
                type="button"
                onClick={() => setIsConfirming(true)}
                className={cn(ITEM_CLASSES, 'font-semibold text-error')}
              >
                Delete
              </button>
              <button type="button" onClick={handleEdit} className={ITEM_CLASSES}>
                Edit
              </button>
            </>
          )}
          <Link to={postPath} onClick={onClose} className={ITEM_CLASSES}>
            Go to post
          </Link>
          <button type="button" onClick={handleCopy} className={ITEM_CLASSES}>
            {isCopied ? 'Link copied!' : 'Copy link'}
          </button>
        </>
      )}
      <button type="button" onClick={onClose} className={ITEM_CLASSES}>
        Cancel
      </button>
    </Modal>
  );
}
