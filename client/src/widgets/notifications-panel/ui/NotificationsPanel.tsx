import { useDispatch, useSelector } from 'react-redux';
import { panelClosed, selectOpenPanel } from '@/shared/model';
import { SidePanel } from '@/shared/ui';

export function NotificationsPanel() {
  const openPanel = useSelector(selectOpenPanel);
  const dispatch = useDispatch();

  if (openPanel !== 'notifications') return null;

  return (
    <SidePanel title="Notifications" onClose={() => dispatch(panelClosed())}>
      <p className="text-sm text-secondary">Your notifications will appear here.</p>
    </SidePanel>
  );
}
