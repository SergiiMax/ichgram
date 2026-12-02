export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const IMAGE_MAX_SIZE = 5 * 1024 * 1024;

export function validateImageFile(file: File) {
  if (!IMAGE_TYPES.includes(file.type)) return 'Only JPEG, PNG and WebP images are allowed';
  if (file.size > IMAGE_MAX_SIZE) return 'Maximum file size is 5 MB';
  return null;
}
