import { useDispatch } from 'react-redux';
import { Link } from 'react-router';
import { ROUTES } from '@/shared/config';
import { createPostOpened, panelToggled } from '@/shared/model';

const LINK_CLASSES = 'hover:text-black';

export function Footer() {
  const dispatch = useDispatch();
  const year = new Date().getFullYear();

  return (
    <footer className="hidden pt-12 pb-10 text-center text-xs text-secondary md:block">
      <nav className="flex flex-wrap justify-center gap-x-12 gap-y-2">
        <Link to={ROUTES.homepage} className={LINK_CLASSES}>
          Home
        </Link>
        <button
          type="button"
          onClick={() => dispatch(panelToggled('search'))}
          className={LINK_CLASSES}
        >
          Search
        </button>
        <Link to={ROUTES.explore} className={LINK_CLASSES}>
          Explore
        </Link>
        <Link to={ROUTES.messages} className={LINK_CLASSES}>
          Messages
        </Link>
        <button
          type="button"
          onClick={() => dispatch(panelToggled('notifications'))}
          className={LINK_CLASSES}
        >
          Notifications
        </button>
        <button type="button" onClick={() => dispatch(createPostOpened())} className={LINK_CLASSES}>
          Create
        </button>
      </nav>
      <p className="mt-11">© {year} ICHgram</p>
    </footer>
  );
}
