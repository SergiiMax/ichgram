import { useRouteError } from 'react-router';
import { ROUTES } from '@/shared/config';
import { Button, buttonClasses } from '@/shared/ui';

const CHUNK_ERROR = /dynamically imported module|module script failed/i;

export function ErrorPage() {
  const error = useRouteError();
  const isNewVersion = error instanceof Error && CHUNK_ERROR.test(error.message);

  return (
    <div className="flex min-h-[60dvh] flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-xl font-bold">
        {isNewVersion ? 'A new version is available' : 'Something went wrong'}
      </h1>
      <p className="mt-4 max-w-md text-base text-secondary">
        {isNewVersion
          ? 'ICHgram has been updated. Reload the page to get the latest version.'
          : 'An unexpected error occurred. Try reloading the page. If it keeps happening, come back a little later.'}
      </p>
      <div className="mt-6 flex gap-3">
        <Button onClick={() => window.location.reload()}>Reload page</Button>
        <a href={ROUTES.homepage} className={buttonClasses('secondary')}>
          Go to home page
        </a>
      </div>
    </div>
  );
}
