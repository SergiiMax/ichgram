import { Link } from 'react-router';
import { phonesImage } from '@/shared/assets';
import { ROUTES } from '@/shared/config';
import { buttonClasses } from '@/shared/ui';

export function NotFoundPage() {
  return (
    <div className="flex items-center justify-center gap-12 py-10 md:py-16">
      <img
        src={phonesImage}
        alt=""
        width={380}
        height={581}
        className="hidden h-auto w-75 shrink-0 lg:block"
      />
      <div className="max-w-xl">
        <h1 className="text-xl font-bold">Oops! Page Not Found (404 Error)</h1>
        <p className="mt-4 text-base text-secondary">
          <span className="block">
            We're sorry, but the page you're looking for doesn't seem to exist.
          </span>
          <span className="block">
            If you typed the URL manually, please double-check the spelling.
          </span>
          <span className="block">If you clicked on a link, it may be outdated or broken.</span>
        </p>
        <Link to={ROUTES.homepage} className={buttonClasses('primary', 'mt-6')}>
          Go to home page
        </Link>
      </div>
    </div>
  );
}
