import { useDispatch, useSelector } from 'react-redux';
import { panelClosed, selectOpenPanel } from '@/shared/model';
import { SidePanel } from '@/shared/ui';
import { SearchResults } from './SearchResults';

export function SearchPanel() {
  const openPanel = useSelector(selectOpenPanel);
  const dispatch = useDispatch();

  if (openPanel !== 'search') return null;

  return (
    <SidePanel title="Search" onClose={() => dispatch(panelClosed())}>
      <SearchResults />
    </SidePanel>
  );
}
