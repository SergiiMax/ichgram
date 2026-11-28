interface ApiErrorBody {
  error?: {
    code?: string;
    message?: string;
  };
}

function getErrorBody(error: unknown): ApiErrorBody | undefined {
  if (typeof error === 'object' && error !== null && 'data' in error) {
    return error.data as ApiErrorBody | undefined;
  }
  return undefined;
}

export function getErrorMessage(
  error: unknown,
  fallback = 'Something went wrong. Please try again.',
) {
  return getErrorBody(error)?.error?.message ?? fallback;
}

export function getErrorCode(error: unknown) {
  return getErrorBody(error)?.error?.code;
}
