import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import {
  logoImage,
  notificationsActiveIcon,
  notificationsIcon,
  searchActiveIcon,
  searchIcon,
} from '@/shared/assets';
import { ROUTES } from '@/shared/config';
import { panelToggled, selectOpenPanel } from '@/shared/model';
import { useGetUnreadCountQuery } from '@/entities/notification';

export function MobileHeader() {
  const openPanel = useSelector(selectOpenPanel);
  const dispatch = useDispatch();
  const { data: unreadCount = 0 } = useGetUnreadCountQuery();

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border bg-white px-4 md:hidden">
      <Link to={ROUTES.homepage}>
        <img src={logoImage} alt="ICHgram" width={80} height={45} />
      </Link>
      <div className="flex items-center gap-4">
        <button type="button" aria-label="Search" onClick={() => dispatch(panelToggled('search'))}>
          <img
            src={openPanel === 'search' ? searchActiveIcon : searchIcon}
            alt=""
            width={24}
            height={24}
          />
        </button>
        <button
          className="relative"
          type="button"
          aria-label="Notifications"
          onClick={() => dispatch(panelToggled('notifications'))}
        >
          <img
            src={openPanel === 'notifications' ? notificationsActiveIcon : notificationsIcon}
            alt=""
            width={24}
            height={24}
          />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-error ring-2 ring-white">
              <span className="sr-only">New notifications</span>
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
