import { useDispatch, useSelector } from 'react-redux';
import { panelClosed, selectOpenPanel } from '@/shared/model';
import { SidePanel } from '@/shared/ui';

export function SearchPanel() {
  const openPanel = useSelector(selectOpenPanel);
  const dispatch = useDispatch();

  if (openPanel !== 'search') return null;

  return (
    <SidePanel title="Search" onClose={() => dispatch(panelClosed())}>
      <p className="text-sm text-secondary">User search will appear here.</p>
    </SidePanel>
  );
}
