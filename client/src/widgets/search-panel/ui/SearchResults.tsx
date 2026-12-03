import { useRef, useState } from 'react';
import { UserRow, useSearchUsersQuery } from '@/entities/user';
import { useDebounce } from '@/shared/lib';
import { Spinner } from '@/shared/ui';

export function SearchResults() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const term = useDebounce(query.trim(), 300);
  const { data: users = [], isFetching } = useSearchUsersQuery(term, { skip: term.length === 0 });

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
                <UserRow user={user} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
