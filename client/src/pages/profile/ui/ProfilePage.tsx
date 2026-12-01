import { useParams } from 'react-router';
import { useGetProfileQuery } from '@/entities/user';
import { getErrorCode } from '@/shared/api';
import { PageContainer, Spinner } from '@/shared/ui';
import { ProfileHeader } from '@/widgets/profile-header';
import { PostsGrid } from '@/widgets/posts-grid';

export function ProfilePage() {
  const { username = '' } = useParams();
  const { data: profile, isLoading, error } = useGetProfileQuery(username);

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    );
  }

  if (!profile) {
    const notFound = getErrorCode(error) === 'USER_NOT_FOUND';
    return (
      <PageContainer size="profile" className="py-16 text-center">
        <h1 className="text-xl font-semibold">
          {notFound ? "Sorry, this page isn't available." : 'Something went wrong.'}
        </h1>
      </PageContainer>
    );
  }

  return (
    <PageContainer size="profile">
      <ProfileHeader key={profile.username} profile={profile} />
      <div className="mt-4 md:mt-19">
        <PostsGrid username={profile.username} />
      </div>
    </PageContainer>
  );
}
