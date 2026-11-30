import { Outlet } from 'react-router';
import { Sidebar } from '@/widgets/sidebar';

export function AppLayout() {
  return (
    <div className="flex min-h-dvh">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1 px-4 py-6">
          <Outlet />
        </main>
        <footer className="py-6 text-center text-xs text-secondary">© 2026 ICHgram</footer>
      </div>
    </div>
  );
}
