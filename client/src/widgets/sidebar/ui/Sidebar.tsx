import { useDispatch, useSelector } from 'react-redux';
import { generatePath, Link, NavLink } from 'react-router';
import { useGetMeQuery } from '@/entities/viewer';
import { LogoutButton } from '@/features/auth';
import {
  createIcon,
  logoImage,
  logoutIcon,
  notificationsActiveIcon,
  notificationsIcon,
  searchActiveIcon,
  searchIcon,
} from '@/shared/assets';
import { ROUTES } from '@/shared/config';
import { cn } from '@/shared/lib';
import { createPostOpened, panelToggled, selectOpenPanel } from '@/shared/model';
import { Avatar } from '@/shared/ui';
import { EXPLORE_LINK, HOME_LINK, MESSAGES_LINK, type NavLinkItem } from '../model/links';
import { useGetUnreadCountQuery } from '@/entities/notification';

const ITEM_CLASSES =
  'flex h-12 items-center gap-4 rounded-lg px-3 text-base transition-colors hover:bg-surface-muted';
const LABEL_CLASSES = 'hidden lg:inline';

interface SidebarLinkProps extends NavLinkItem {
  forceInactive: boolean;
}

function SidebarLink({ to, label, icon, activeIcon, forceInactive }: SidebarLinkProps) {
  return (
    <NavLink
      to={to}
      end={to === ROUTES.homepage}
      aria-label={label}
      className={({ isActive }) => cn(ITEM_CLASSES, isActive && !forceInactive && 'font-bold')}
    >
      {({ isActive }) => (
        <>
          <img src={isActive && !forceInactive ? activeIcon : icon} alt="" width={24} height={24} />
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
  hasBadge?: boolean;
  onClick?: () => void;
}

function SidebarButton({
  label,
  icon,
  activeIcon,
  isActive = false,
  hasBadge = false,
  onClick,
}: SidebarButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(ITEM_CLASSES, 'w-full text-left', isActive && 'font-bold')}
    >
      <span className="relative">
        <img src={isActive && activeIcon ? activeIcon : icon} alt="" width={24} height={24} />
        {hasBadge && <UnreadDot />}
      </span>

      <span className={LABEL_CLASSES}>{label}</span>
    </button>
  );
}

function UnreadDot() {
  return (
    <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-error ring-2 ring-white">
      <span className="sr-only">New notifications</span>
    </span>
  );
}

export function Sidebar() {
  const { data: me } = useGetMeQuery();
  const openPanel = useSelector(selectOpenPanel);
  const dispatch = useDispatch();
  const isPanelOpen = openPanel !== null;
  const { data: unreadCount = 0 } = useGetUnreadCountQuery();

  return (
    <aside className="sticky top-0 hidden h-dvh w-sidebar-narrow shrink-0 flex-col border-r border-border px-3 pt-7 pb-6 md:flex lg:w-sidebar">
      <Link to={ROUTES.homepage} className="mb-5 ml-3 hidden self-start lg:block">
        <img src={logoImage} alt="ICHgram" width={97} height={55} />
      </Link>
      <nav className="flex flex-1 flex-col gap-2">
        <SidebarLink {...HOME_LINK} forceInactive={isPanelOpen} />
        <SidebarButton
          label="Search"
          icon={searchIcon}
          activeIcon={searchActiveIcon}
          isActive={openPanel === 'search'}
          onClick={() => dispatch(panelToggled('search'))}
        />
        <SidebarLink {...EXPLORE_LINK} forceInactive={isPanelOpen} />
        <SidebarLink {...MESSAGES_LINK} forceInactive={isPanelOpen} />
        <SidebarButton
          label="Notifications"
          icon={notificationsIcon}
          activeIcon={notificationsActiveIcon}
          isActive={openPanel === 'notifications'}
          hasBadge={unreadCount > 0}
          onClick={() => dispatch(panelToggled('notifications'))}
        />
        <SidebarButton
          label="Create"
          icon={createIcon}
          onClick={() => dispatch(createPostOpened())}
        />

        {me && (
          <NavLink
            to={generatePath(ROUTES.profile, { username: me.username })}
            aria-label="Profile"
            className={({ isActive }) =>
              cn(ITEM_CLASSES, 'mt-10', isActive && !isPanelOpen && 'font-bold')
            }
          >
            <Avatar src={me.avatarUrl} username={me.username} size={24} />
            <span className={LABEL_CLASSES}>Profile</span>
          </NavLink>
        )}
        <LogoutButton className={cn(ITEM_CLASSES, 'mt-auto w-full')}>
          <img src={logoutIcon} alt="" width={24} height={24} />
          <span className={LABEL_CLASSES}>Log out</span>
        </LogoutButton>
      </nav>
    </aside>
  );
}
