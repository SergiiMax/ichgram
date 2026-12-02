import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type SubmitEvent,
} from 'react';
import { useGetMeQuery } from '@/entities/viewer';
import { getErrorMessage } from '@/shared/api';
import { uploadIcon } from '@/shared/assets';
import { cn, formatCount, IMAGE_TYPES, insertAtCursor, validateImageFile } from '@/shared/lib';
import { Avatar, EmojiButton } from '@/shared/ui';

const CAPTION_MAX = 2200;

export interface PostFormValues {
  file: File | null;
  caption: string;
}

interface PostFormProps {
  title: string;
  submitLabel: string;
  initialImageUrl?: string;
  initialCaption?: string;
  isSubmitting: boolean;
  onSubmit: (values: PostFormValues) => Promise<void>;
}

export function PostForm({
  title,
  submitLabel,
  initialImageUrl,
  initialCaption = '',
  isSubmitting,
  onSubmit,
}: PostFormProps) {
  const { data: me } = useGetMeQuery();
  const inputRef = useRef<HTMLInputElement>(null);
  const captionRef = useRef<HTMLTextAreaElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState(initialCaption);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!preview) return;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  const imageUrl = preview ?? initialImageUrl;
  const hasChanges = file !== null || caption !== initialCaption;
  const canSubmit = Boolean(imageUrl) && hasChanges && !isSubmitting;

  const selectFile = (selected: File) => {
    const fileError = validateImageFile(selected);
    if (fileError) {
      setError(fileError);
      return;
    }
    setError(null);
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    event.target.value = '';
    if (selected) selectFile(selected);
  };

  const handleDragOver = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDrop = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const dropped = event.dataTransfer.files[0];
    if (dropped) selectFile(dropped);
  };

  const insertEmoji = (emoji: string) => {
    const field = captionRef.current;
    if (!field) return;
    const { value, cursor } = insertAtCursor(field, emoji);
    if (value.length > CAPTION_MAX) return;
    setCaption(value);
    requestAnimationFrame(() => {
      field.focus();
      field.setSelectionRange(cursor, cursor);
    });
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;

    try {
      await onSubmit({ file, caption: caption.trim() });
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col">
      <div className="relative flex items-center justify-center border-b border-border py-3">
        <h2 className="font-semibold">{title}</h2>
        <button
          type="submit"
          disabled={!canSubmit}
          className="absolute right-4 font-semibold text-primary hover:text-primary-hover disabled:opacity-40"
        >
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>

      <div className="flex flex-col md:h-130 md:flex-row">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          aria-label={imageUrl ? 'Change photo' : 'Select photo'}
          className={cn(
            'flex aspect-square w-full items-center justify-center bg-surface-input md:aspect-auto md:h-full md:w-3/5',
            isDragging && 'bg-border',
          )}
        >
          {imageUrl ? (
            <img src={imageUrl} alt="" className="size-full object-contain" />
          ) : (
            <span className="flex flex-col items-center gap-3 text-secondary">
              <img src={uploadIcon} alt="" width={64} height={64} />
              Drag a photo here or click to select
            </span>
          )}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={IMAGE_TYPES.join(',')}
          onChange={handleChange}
          className="hidden"
        />

        <div className="flex flex-col md:w-2/5 md:border-l md:border-border">
          {me && (
            <div className="flex items-center gap-3 px-4 pt-4">
              <Avatar src={me.avatarUrl} username={me.username} size={28} />
              <span className="font-semibold">{me.username}</span>
            </div>
          )}
          <div className="relative border-b border-border">
            <textarea
              ref={captionRef}
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              maxLength={CAPTION_MAX}
              placeholder="Write a caption..."
              aria-label="Caption"
              rows={7}
              className="w-full resize-none px-4 pt-3 pb-10 placeholder:text-secondary focus:outline-none"
            />
            <div className="absolute bottom-3 left-4">
              <EmojiButton onSelect={insertEmoji} placement="bottom" size={20} />
            </div>

            <span className="absolute right-4 bottom-3 text-xs text-placeholder">
              {formatCount(caption.length)}/{formatCount(CAPTION_MAX)}
            </span>
          </div>
          {error && <p className="px-4 pt-3 text-xs text-error">{error}</p>}
        </div>
      </div>
    </form>
  );
}
