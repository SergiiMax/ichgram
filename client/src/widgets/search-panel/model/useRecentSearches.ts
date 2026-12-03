import type { UserPreview } from '@/entities/user';
import { useLocalStorage } from '@/shared/lib';

const MAX_RECENT = 5;

export function useRecentSearches(userId: string) {
  const [recent, setRecent] = useLocalStorage<UserPreview[]>(`ichgram:recent-search:${userId}`, []);

  const add = (user: UserPreview) => {
    const { id, username, fullName, avatarUrl } = user;
    setRecent((list) =>
      [{ id, username, fullName, avatarUrl }, ...list.filter((item) => item.id !== id)].slice(
        0,
        MAX_RECENT,
      ),
    );
  };

  const remove = (id: string) => setRecent((list) => list.filter((item) => item.id !== id));

  const clear = () => setRecent([]);

  return { recent, add, remove, clear };
}
