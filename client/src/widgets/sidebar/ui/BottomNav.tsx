import { generatePath, NavLink } from 'react-router';
import { useGetMeQuery } from '@/entities/viewer';
import { createIcon } from '@/shared/assets';
import { ROUTES } from '@/shared/config';
import { cn } from '@/shared/lib';
import { Avatar } from '@/shared/ui';
import { EXPLORE_LINK, HOME_LINK, MESSAGES_LINK, type NavLinkItem } from '../model/links';
import { useDispatch } from 'react-redux';
import { createPostOpened } from '@/shared/model';

const ITEM_CLASSES = 'flex flex-1 items-center justify-center';

function BottomNavLink({ to, label, icon, activeIcon }: NavLinkItem) {
  return (
    <NavLink to={to} end={to === ROUTES.homepage} aria-label={label} className={ITEM_CLASSES}>
      {({ isActive }) => <img src={isActive ? activeIcon : icon} alt="" width={24} height={24} />}
    </NavLink>
  );
}

export function BottomNav() {
  const { data: me } = useGetMeQuery();
  const dispatch = useDispatch();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 flex h-12 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <BottomNavLink {...HOME_LINK} />
      <BottomNavLink {...EXPLORE_LINK} />
      <button
        type="button"
        aria-label="Create"
        onClick={() => dispatch(createPostOpened())}
        className={ITEM_CLASSES}
      >
        <img src={createIcon} alt="" width={24} height={24} />
      </button>
      <BottomNavLink {...MESSAGES_LINK} />
      {me && (
        <NavLink
          to={generatePath(ROUTES.profile, { username: me.username })}
          aria-label="Profile"
          className={ITEM_CLASSES}
        >
          {({ isActive }) => (
            <Avatar
              src={me.avatarUrl}
              username={me.username}
              size={24}
              className={cn(isActive && 'ring-2 ring-black')}
            />
          )}
        </NavLink>
      )}
    </nav>
  );
}
