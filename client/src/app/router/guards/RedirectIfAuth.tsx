import { Navigate, Outlet, useLocation } from 'react-router';
import { useGetMeQuery } from '@/entities/viewer';
import { ROUTES } from '@/shared/config';
import { Spinner } from '@/shared/ui';

export function RedirectIfAuth() {
  const { data: me, isLoading } = useGetMeQuery();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <Spinner />
      </div>
    );
  }
  if (me) {
    const from = (location.state as { from?: Location } | null)?.from;
    return <Navigate to={from ?? ROUTES.homepage} replace />;
  }

  return <Outlet />;
}
