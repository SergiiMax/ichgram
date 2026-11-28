interface ApiErrorBody {
  error?: {
    code?: string;
    message?: string;
  };
}

export function getErrorMessage(
  error: unknown,
  fallback = 'Something went wrong. Please try again.',
) {
  if (typeof error === 'object' && error !== null && 'data' in error) {
    const body = error.data as ApiErrorBody | undefined;
    return body?.error?.message ?? fallback;
  }
  return fallback;
}
