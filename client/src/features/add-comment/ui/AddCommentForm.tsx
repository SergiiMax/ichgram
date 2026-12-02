import { useState, type Ref, type SubmitEvent } from 'react';
import { useAddCommentMutation } from '../api/addCommentApi';
import { getErrorMessage } from '@/shared/api';
import { emojiIcon } from '@/shared/assets';

const MAX_LENGTH = 500;

interface AddCommentFormProps {
  postId: string;
  ref?: Ref<HTMLInputElement>;
}

export function AddCommentForm({ postId, ref }: AddCommentFormProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [addComment, { isLoading }] = useAddCommentMutation();
  const trimmed = text.trim();

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!trimmed) return;

    try {
      await addComment({ postId, text: trimmed }).unwrap();
      setText('');
      setError(null);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-border px-4 py-3">
      <div className="flex items-center gap-3">
        <img src={emojiIcon} alt="" width={24} height={24} />
        <input
          ref={ref}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Add comment"
          aria-label="Add comment"
          maxLength={MAX_LENGTH}
          className="min-w-0 flex-1 bg-transparent placeholder:text-secondary focus:outline-none"
        />
        <button
          type="submit"
          disabled={!trimmed || isLoading}
          className="font-semibold text-primary hover:text-primary-hover disabled:opacity-40"
        >
          Send
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-error">{error}</p>}
    </form>
  );
}
