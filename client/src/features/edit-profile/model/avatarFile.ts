export const AVATAR_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const AVATAR_MAX_SIZE = 5 * 1024 * 1024;

export function validateAvatarFile(file: File) {
  if (!AVATAR_TYPES.includes(file.type)) return 'Only JPEG, PNG and WebP images are allowed';
  if (file.size > AVATAR_MAX_SIZE) return 'Maximum file size is 5 MB';
  return null;
}
