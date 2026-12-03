import { useImperativeHandle, useRef, useState, type Ref, type SubmitEvent } from 'react';
import { getErrorMessage } from '@/shared/api';
import { insertAtCursor } from '@/shared/lib';
import { EmojiButton } from '@/shared/ui';
import { useAddCommentMutation } from '../api/addCommentApi';

const MAX_LENGTH = 500;

export interface AddCommentFormHandle {
  focus: () => void;
}

interface AddCommentFormProps {
  postId: string;
  ref?: Ref<AddCommentFormHandle>;
}

export function AddCommentForm({ postId, ref }: AddCommentFormProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [addComment, { isLoading }] = useAddCommentMutation();
  const trimmed = text.trim();

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
  }));

  const insertEmoji = (emoji: string) => {
    const field = inputRef.current;
    if (!field) return;
    const { value, cursor } = insertAtCursor(field, emoji);
    if (value.length > MAX_LENGTH) return;
    setText(value);
    requestAnimationFrame(() => {
      field.focus();
      field.setSelectionRange(cursor, cursor);
    });
  };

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
        <EmojiButton onSelect={insertEmoji} />
        <input
          ref={inputRef}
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
