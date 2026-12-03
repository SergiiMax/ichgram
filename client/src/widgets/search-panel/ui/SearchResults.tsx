import { useRef, useState } from 'react';
import { UserRow, useSearchUsersQuery, type UserPreview } from '@/entities/user';
import { useDebounce } from '@/shared/lib';
import { Spinner } from '@/shared/ui';
import { useRecentSearches } from '../model/useRecentSearches';

interface SearchResultsProps {
  userId: string;
}

export function SearchResults({ userId }: SearchResultsProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const term = useDebounce(query.trim(), 300);
  const { data: users = [], isFetching } = useSearchUsersQuery(term, { skip: term.length === 0 });

  const {
    recent,
    add: addRecent,
    remove: removeRecent,
    clear: clearRecent,
  } = useRecentSearches(userId);

  const clear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          enterKeyHint="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search"
          aria-label="Search users"
          maxLength={30}
          autoFocus
          className="h-10 w-full rounded-lg bg-surface-muted pr-10 pl-4 text-base placeholder:text-placeholder focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={clear}
            aria-label="Clear search"
            className="absolute top-1/2 right-3 flex size-4 -translate-y-1/2 items-center justify-center rounded-full bg-placeholder text-xs leading-none text-white"
          >
            ×
          </button>
        )}
      </div>

      <div className="-mx-4 mt-6 flex-1 overflow-y-auto md:-mx-6">
        {term.length === 0 && (
          <RecentList
            recent={recent}
            onOpen={addRecent}
            onRemove={removeRecent}
            onClear={clearRecent}
          />
        )}

        {term.length > 0 && isFetching && (
          <div className="flex justify-center py-6">
            <Spinner />
          </div>
        )}
        {term.length > 0 && !isFetching && users.length === 0 && (
          <p className="px-6 py-6 text-center text-secondary">No results found.</p>
        )}
        {term.length > 0 && !isFetching && (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                <UserRow user={user} onNavigate={() => addRecent(user)} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

interface RecentListProps {
  recent: UserPreview[];
  onOpen: (user: UserPreview) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

function RecentList({ recent, onOpen, onRemove, onClear }: RecentListProps) {
  return (
    <section>
      <div className="flex items-center justify-between px-4 md:px-6">
        <h3 className="text-base font-semibold">Recent</h3>
        {recent.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="font-semibold text-primary hover:text-primary-hover"
          >
            Clear all
          </button>
        )}
      </div>
      {recent.length === 0 ? (
        <p className="py-10 text-center text-secondary">No recent searches.</p>
      ) : (
        <ul className="mt-2">
          {recent.map((user) => (
            <li key={user.id}>
              <UserRow
                user={user}
                onNavigate={() => onOpen(user)}
                action={
                  <button
                    type="button"
                    onClick={() => onRemove(user.id)}
                    aria-label={`Remove ${user.username} from recent`}
                    className="flex size-8 items-center justify-center rounded-full text-xl text-secondary hover:bg-surface-muted hover:text-black"
                  >
                    ×
                  </button>
                }
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
