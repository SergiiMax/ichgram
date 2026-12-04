import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet, useLocation } from 'react-router';
import { Footer } from '@/widgets/footer';
import { NotificationsPanel } from '@/widgets/notifications-panel';
import { SearchPanel } from '@/widgets/search-panel';
import { BottomNav, MobileHeader, Sidebar } from '@/widgets/sidebar';
import { PostModal } from '@/widgets/post-details';
import { CreatePostModal, EditPostModal } from '@/features/post-editor';
import { createPostClosed, editPostClosed, panelClosed, postModalClosed } from '@/shared/model';
import { useSocketConnection } from '@/shared/api';

export function AppLayout() {
  const dispatch = useDispatch();
  const { key } = useLocation();
  useSocketConnection();

  useEffect(() => {
    dispatch(panelClosed());
    dispatch(postModalClosed());
    dispatch(createPostClosed());
    dispatch(editPostClosed());
  }, [key, dispatch]);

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
        <Footer />
      </div>
      <BottomNav />
      <PostModal />
      <CreatePostModal />
      <EditPostModal />
    </div>
  );
}
