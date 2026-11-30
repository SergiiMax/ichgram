import { useDispatch, useSelector } from 'react-redux';
import { generatePath, Link, NavLink } from 'react-router';
import { useGetMeQuery } from '@/entities/viewer';
import { LogoutButton } from '@/features/auth';
import {
  createIcon,
  logoImage,
  notificationsActiveIcon,
  notificationsIcon,
  searchActiveIcon,
  searchIcon,
} from '@/shared/assets';
import { ROUTES } from '@/shared/config';
import { cn } from '@/shared/lib';
import { panelToggled, selectOpenPanel } from '@/shared/model';
import { Avatar } from '@/shared/ui';
import { EXPLORE_LINK, HOME_LINK, MESSAGES_LINK, type NavLinkItem } from '../model/links';

const ITEM_CLASSES =
  'flex h-12 items-center gap-4 rounded-lg px-3 text-base transition-colors hover:bg-surface-muted';
const LABEL_CLASSES = 'hidden lg:inline';

function SidebarLink({ to, label, icon, activeIcon }: NavLinkItem) {
  return (
    <NavLink
      to={to}
      end={to === ROUTES.homepage}
      aria-label={label}
      className={({ isActive }) => cn(ITEM_CLASSES, isActive && 'font-bold')}
    >
      {({ isActive }) => (
        <>
          <img src={isActive ? activeIcon : icon} alt="" width={24} height={24} />
          <span className={LABEL_CLASSES}>{label}</span>
        </>
      )}
    </NavLink>
  );
}

interface SidebarButtonProps {
  label: string;
  icon: string;
  activeIcon?: string;
  isActive?: boolean;
  onClick?: () => void;
}

function SidebarButton({ label, icon, activeIcon, isActive = false, onClick }: SidebarButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(ITEM_CLASSES, 'w-full text-left', isActive && 'font-bold')}
    >
      <img src={isActive && activeIcon ? activeIcon : icon} alt="" width={24} height={24} />
      <span className={LABEL_CLASSES}>{label}</span>
    </button>
  );
}

export function Sidebar() {
  const { data: me } = useGetMeQuery();
  const openPanel = useSelector(selectOpenPanel);
  const dispatch = useDispatch();

  return (
    <aside className="sticky top-0 hidden h-dvh w-sidebar-narrow shrink-0 flex-col border-r border-border px-3 pt-7 pb-6 md:flex lg:w-sidebar">
      <Link to={ROUTES.homepage} className="mb-5 ml-3 hidden self-start lg:block">
        <img src={logoImage} alt="ICHgram" width={97} height={55} />
      </Link>
      <nav className="flex flex-1 flex-col gap-2">
        <SidebarLink {...HOME_LINK} />
        <SidebarButton
          label="Search"
          icon={searchIcon}
          activeIcon={searchActiveIcon}
          isActive={openPanel === 'search'}
          onClick={() => dispatch(panelToggled('search'))}
        />
        <SidebarLink {...EXPLORE_LINK} />
        <SidebarLink {...MESSAGES_LINK} />
        <SidebarButton
          label="Notifications"
          icon={notificationsIcon}
          activeIcon={notificationsActiveIcon}
          isActive={openPanel === 'notifications'}
          onClick={() => dispatch(panelToggled('notifications'))}
        />
        <SidebarButton label="Create" icon={createIcon} />
        {me && (
          <NavLink
            to={generatePath(ROUTES.profile, { username: me.username })}
            aria-label="Profile"
            className={({ isActive }) => cn(ITEM_CLASSES, 'mt-10', isActive && 'font-bold')}
          >
            <Avatar src={me.avatarUrl} username={me.username} size={24} />
            <span className={LABEL_CLASSES}>Profile</span>
          </NavLink>
        )}
        <LogoutButton className={cn(ITEM_CLASSES, 'mt-auto hidden w-full lg:flex')} />
      </nav>
    </aside>
  );
}
