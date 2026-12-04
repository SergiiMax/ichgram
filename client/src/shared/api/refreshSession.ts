let refreshPromise: Promise<boolean> | null = null;

export function refreshSession() {
  refreshPromise ??= fetch('/api/v1/auth/refresh', { method: 'POST', credentials: 'include' })
    .then((response) => response.ok)
    .catch(() => false)
    .finally(() => {
      refreshPromise = null;
    });
  return refreshPromise;
}
