import { PageContainer } from '@/shared/ui';
import { ExploreGrid } from '@/widgets/explore-grid';

export function ExplorePage() {
  return (
    <PageContainer size="explore" className="md:pt-6">
      <ExploreGrid />
    </PageContainer>
  );
}
