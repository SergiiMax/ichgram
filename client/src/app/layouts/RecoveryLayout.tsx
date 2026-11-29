import { Link, Outlet } from 'react-router';
import { logoImage } from '@/shared/assets';
import { ROUTES } from '@/shared/config';

export function RecoveryLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-border px-4 py-3 sm:px-11">
        <Link to={ROUTES.login} className="inline-block">
          <img src={logoImage} alt="ICHgram" width={90} height={51} />
        </Link>
      </header>
      <main className="flex flex-1 justify-center px-4 py-10 sm:py-16">
        <Outlet />
      </main>
    </div>
  );
}
