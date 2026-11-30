import { generatePath, Link, NavLink } from 'react-router';
import { useGetMeQuery } from '@/entities/viewer';
import { LogoutButton } from '@/features/auth';
import {
  createIcon,
  exploreActiveIcon,
  exploreIcon,
  homeActiveIcon,
  homeIcon,
  logoImage,
  messagesActiveIcon,
  messagesIcon,
  notificationsIcon,
  searchIcon,
  notificationsActiveIcon,
  searchActiveIcon,
} from '@/shared/assets';
import { ROUTES } from '@/shared/config';
import { cn } from '@/shared/lib';
import { Avatar } from '@/shared/ui';
import { useDispatch, useSelector } from 'react-redux';
import { panelToggled, selectOpenPanel } from '@/shared/model';

const ITEM_CLASSES =
  'flex h-12 items-center gap-4 rounded-lg px-3 text-base transition-colors hover:bg-surface-muted';

const HOME_LINK = {
  to: ROUTES.homepage,
  label: 'Home',
  icon: homeIcon,
  activeIcon: homeActiveIcon,
};
const EXPLORE_LINK = {
  to: ROUTES.explore,
  label: 'Explore',
  icon: exploreIcon,
  activeIcon: exploreActiveIcon,
};
const MESSAGES_LINK = {
  to: ROUTES.messages,
  label: 'Messages',
  icon: messagesIcon,
  activeIcon: messagesActiveIcon,
};

interface SidebarLinkProps {
  to: string;
  label: string;
  icon: string;
  activeIcon: string;
}

function SidebarLink({ to, label, icon, activeIcon }: SidebarLinkProps) {
  return (
    <NavLink
      to={to}
      end={to === ROUTES.homepage}
      className={({ isActive }) => cn(ITEM_CLASSES, isActive && 'font-bold')}
    >
      {({ isActive }) => (
        <>
          <img src={isActive ? activeIcon : icon} alt="" width={24} height={24} />
          {label}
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
      className={cn(ITEM_CLASSES, 'w-full text-left', isActive && 'font-bold')}
    >
      <img src={isActive && activeIcon ? activeIcon : icon} alt="" width={24} height={24} />
      {label}
    </button>
  );
}

export function Sidebar() {
  const { data: me } = useGetMeQuery();
  const openPanel = useSelector(selectOpenPanel);
  const dispatch = useDispatch();

  return (
    <aside className="sticky top-0 flex h-dvh w-sidebar shrink-0 flex-col border-r border-border px-3 pt-7 pb-6">
      <Link to={ROUTES.homepage} className="mb-5 ml-3 self-start">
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
            className={({ isActive }) => cn(ITEM_CLASSES, 'mt-10', isActive && 'font-bold')}
          >
            <Avatar src={me.avatarUrl} username={me.username} size={24} />
            Profile
          </NavLink>
        )}
        <LogoutButton className={cn(ITEM_CLASSES, 'mt-auto w-full')} />
      </nav>
    </aside>
  );
}
