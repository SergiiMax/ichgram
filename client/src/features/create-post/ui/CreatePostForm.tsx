import type { Post } from '@/entities/post';
import { useGetMeQuery } from '@/entities/viewer';
import { useCreatePostMutation } from '../api/createPostApi';
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type SubmitEvent,
} from 'react';
import { cn, formatCount, IMAGE_TYPES, validateImageFile } from '@/shared/lib';
import { getErrorMessage } from '@/shared/api';
import { emojiIcon, uploadIcon } from '@/shared/assets';
import { Avatar } from '@/shared/ui';

const CAPTION_MAX = 2200;

interface CreatePostFormProps {
  onCreated: (post: Post) => void;
}

export function CreatePostForm({ onCreated }: CreatePostFormProps) {
  const { data: me } = useGetMeQuery();
  const [createPost, { isLoading }] = useCreatePostMutation();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!preview) return;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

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

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);
    formData.append('caption', caption.trim());

    try {
      const post = await createPost(formData).unwrap();
      onCreated(post);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col">
      <div className="relative flex items-center justify-center border-b border-border py-3">
        <h2 className="font-semibold">Create new post</h2>
        <button
          type="submit"
          disabled={!file || isLoading}
          className="absolute right-4 font-semibold text-primary hover:text-primary-hover disabled:opacity-40"
        >
          {isLoading ? 'Sharing...' : 'Share'}
        </button>
      </div>

      <div className="flex flex-col md:h-130 md:flex-row">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          aria-label={file ? 'Change photo' : 'Select photo'}
          className={cn(
            'flex aspect-square w-full items-center justify-center bg-surface-input md:aspect-auto md:h-full md:w-3/5',
            isDragging && 'bg-border',
          )}
        >
          {preview ? (
            <img src={preview} alt="" className="size-full object-contain" />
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
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              maxLength={CAPTION_MAX}
              placeholder="Write a caption..."
              aria-label="Caption"
              rows={7}
              className="w-full resize-none px-4 pt-3 pb-10 placeholder:text-secondary focus:outline-none"
            />
            <img
              src={emojiIcon}
              alt=""
              width={20}
              height={20}
              className="absolute bottom-3 left-4"
            />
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
