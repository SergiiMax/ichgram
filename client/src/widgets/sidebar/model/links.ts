import {
  exploreActiveIcon,
  exploreIcon,
  homeActiveIcon,
  homeIcon,
  messagesActiveIcon,
  messagesIcon,
} from '@/shared/assets';
import { ROUTES } from '@/shared/config';

export interface NavLinkItem {
  to: string;
  label: string;
  icon: string;
  activeIcon: string;
}

export const HOME_LINK: NavLinkItem = {
  to: ROUTES.homepage,
  label: 'Home',
  icon: homeIcon,
  activeIcon: homeActiveIcon,
};

export const EXPLORE_LINK: NavLinkItem = {
  to: ROUTES.explore,
  label: 'Explore',
  icon: exploreIcon,
  activeIcon: exploreActiveIcon,
};

export const MESSAGES_LINK: NavLinkItem = {
  to: ROUTES.messages,
  label: 'Messages',
  icon: messagesIcon,
  activeIcon: messagesActiveIcon,
};
