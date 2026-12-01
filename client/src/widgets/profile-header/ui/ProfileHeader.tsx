import { Link } from 'react-router';
import { ProfileAvatar, type FollowListType, type Profile } from '@/entities/user';
import { ROUTES } from '@/shared/config';
import { formatCount } from '@/shared/lib';
import { buttonClasses } from '@/shared/ui';
import { linkIcon } from '@/shared/assets';
import { ProfileBio } from './ProfileBio';
import { FollowButton } from '@/features/follow';
import { FollowListModal } from './FollowListModal';
import { useState } from 'react';
import { LogoutButton } from '@/features/auth';

interface ProfileHeaderProps {
  profile: Profile;
}

interface Stat {
  label: string;
  value: number;
  list?: FollowListType;
}

function displayWebsite(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  const [openList, setOpenList] = useState<FollowListType | null>(null);

  const stats: Stat[] = [
    { label: 'posts', value: profile.postsCount },
    { label: 'followers', value: profile.followersCount, list: 'followers' },
    { label: 'following', value: profile.followingCount, list: 'following' },
  ];

  return (
    <header className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 md:items-start md:gap-x-21 md:pt-7 md:pl-5">
      <div className="md:row-span-3">
        <ProfileAvatar
          src={profile.avatarUrl}
          username={profile.username}
          size={86}
          className="md:hidden"
        />
        <ProfileAvatar
          src={profile.avatarUrl}
          username={profile.username}
          size={150}
          className="hidden md:inline-flex"
        />
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-3">
        <h1 className="truncate text-lg">{profile.username}</h1>
        <div className="flex w-full gap-2 md:w-auto">
          {profile.isMe ? (
            <>
              <Link
                to={ROUTES.editProfile}
                className={buttonClasses('secondary', 'flex-1 md:w-42 md:flex-none')}
              >
                Edit profile
              </Link>
              <LogoutButton className={buttonClasses('secondary', 'flex-1 md:hidden')} />
            </>
          ) : (
            <>
              <FollowButton
                username={profile.username}
                isFollowing={profile.isFollowing}
                className="flex-1 md:w-33 md:flex-none"
              />

              <Link
                to={ROUTES.messages}
                className={buttonClasses('secondary', 'flex-1 md:w-47 md:flex-none')}
              >
                Message
              </Link>
            </>
          )}
        </div>
      </div>

      <ul className="order-last col-span-2 flex justify-around border-y border-border py-3 text-sm md:order-0 md:col-span-1 md:mt-3 md:justify-start md:gap-x-22 md:border-0 md:p-0 md:text-base">
        {stats.map(({ label, value, list }) => {
          const content = (
            <>
              <span className="font-semibold">{formatCount(value)}</span> {label}
            </>
          );
          return (
            <li key={label}>
              {list ? (
                <button
                  type="button"
                  onClick={() => setOpenList(list)}
                  className="hover:opacity-70"
                >
                  {content}
                </button>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>

      <div className="col-span-2 text-sm md:col-span-1 md:mt-2">
        {profile.fullName && <p className="font-semibold">{profile.fullName}</p>}
        {profile.bio && <ProfileBio text={profile.bio} />}
        {profile.website && (
          <a
            href={profile.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 font-semibold text-link hover:underline"
          >
            <img src={linkIcon} alt="" width={12} height={12} />
            {displayWebsite(profile.website)}
          </a>
        )}
      </div>
      {openList && (
        <FollowListModal
          username={profile.username}
          type={openList}
          onClose={() => setOpenList(null)}
        />
      )}
    </header>
  );
}
