import { useDispatch, useSelector } from 'react-redux';
import { panelClosed, selectOpenPanel } from '@/shared/model';
import { SidePanel } from '@/shared/ui';
import { NotificationsList } from './NotificationsList';

export function NotificationsPanel() {
  const openPanel = useSelector(selectOpenPanel);
  const dispatch = useDispatch();

  if (openPanel !== 'notifications') return null;

  return (
    <SidePanel title="Notifications" onClose={() => dispatch(panelClosed())}>
      <div className="-mx-4 min-h-0 flex-1 overflow-y-auto md:-mx-6">
        <NotificationsList />
      </div>
    </SidePanel>
  );
}
