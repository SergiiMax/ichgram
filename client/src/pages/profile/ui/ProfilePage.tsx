import { useParams } from 'react-router';
import { PageContainer } from '@/shared/ui';

export function ProfilePage() {
  const { username } = useParams();

  return (
    <PageContainer size="profile">
      <h1 className="text-xl font-semibold">Profile: {username}</h1>
    </PageContainer>
  );
}
