import { useDispatch, useSelector } from 'react-redux';
import { panelClosed, selectOpenPanel } from '@/shared/model';
import { SidePanel } from '@/shared/ui';
import { SearchResults } from './SearchResults';
import { useGetMeQuery } from '@/entities/viewer';

export function SearchPanel() {
  const openPanel = useSelector(selectOpenPanel);
  const dispatch = useDispatch();
  const { data: me } = useGetMeQuery();

  if (openPanel !== 'search' || !me) return null;

  return (
    <SidePanel title="Search" onClose={() => dispatch(panelClosed())}>
      <SearchResults userId={me.id} />
    </SidePanel>
  );
}
