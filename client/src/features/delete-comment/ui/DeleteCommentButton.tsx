import { useDeleteCommentMutation } from '../api/deleteCommentApi';

interface DeleteCommentButtonProps {
  commentId: string;
  postId: string;
}

export function DeleteCommentButton({ commentId, postId }: DeleteCommentButtonProps) {
  const [deleteComment, { isLoading, isError }] = useDeleteCommentMutation();

  return (
    <button
      type="button"
      onClick={() => deleteComment({ commentId, postId })}
      disabled={isLoading}
      className="font-semibold hover:text-black disabled:opacity-50"
    >
      {isError ? 'Try again' : 'Delete'}
    </button>
  );
}
