import type { CurrentUser } from '@/entities/viewer';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { useUpdateAvatarMutation } from '../api/editProfileApi';
import { AVATAR_TYPES, validateAvatarFile } from '../model/avatarFile';
import { getErrorMessage } from '@/shared/api';
import { Avatar, Button } from '@/shared/ui';
import { cn } from '@/shared/lib';

interface AvatarUploadProps {
  user: CurrentUser;
}

export function AvatarUpload({ user }: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [updateAvatar, { isLoading }] = useUpdateAvatarMutation();

  useEffect(() => {
    if (!preview) return;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const fileError = validateAvatarFile(file);
    if (fileError) {
      setError(fileError);
      return;
    }

    setError(null);
    setPreview(URL.createObjectURL(file));

    const formData = new FormData();
    formData.append('avatar', file);

    try {
      await updateAvatar(formData).unwrap();
    } catch (err) {
      setPreview(null);
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="rounded-2xl bg-surface-muted p-4">
      <div className="flex items-center gap-4">
        <Avatar
          src={preview ?? user.avatarUrl}
          username={user.username}
          size={56}
          className={cn(isLoading && 'opacity-50')}
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-semibold">{user.username}</p>
          {user.bio && <p className="line-clamp-2 text-secondary">{user.bio}</p>}
        </div>
        <Button
          onClick={() => inputRef.current?.click()}
          isLoading={isLoading}
          className="w-28 shrink-0"
        >
          New photo
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept={AVATAR_TYPES.join(',')}
          onChange={handleChange}
          className="hidden"
        />
      </div>
      {error && <p className="mt-2 text-xs text-error">{error}</p>}
    </div>
  );
}
