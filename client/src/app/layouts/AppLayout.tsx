import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet, useLocation } from 'react-router';
import { panelClosed } from '@/shared/model';
import { NotificationsPanel } from '@/widgets/notifications-panel';
import { SearchPanel } from '@/widgets/search-panel';
import { BottomNav, MobileHeader, Sidebar } from '@/widgets/sidebar';

export function AppLayout() {
  const { pathname } = useLocation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(panelClosed());
  }, [pathname, dispatch]);

  return (
    <div className="flex min-h-dvh">
      <Sidebar />
      <SearchPanel />
      <NotificationsPanel />
      <div className="flex min-w-0 flex-1 flex-col pb-12 md:pb-0">
        <MobileHeader />
        <main className="flex-1 px-4 py-6">
          <Outlet />
        </main>
        <footer className="py-6 text-center text-xs text-secondary">© 2026 ICHgram</footer>
      </div>
      <BottomNav />
    </div>
  );
}
