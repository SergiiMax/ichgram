import { PageContainer } from '@/shared/ui';
import { Feed } from '@/widgets/feed';

export function HomePage() {
  return (
    <PageContainer size="feed" className="md:pt-6">
      <Feed />
    </PageContainer>
  );
}
