import { PageContainer } from '@/shared/ui';
import { PostDetails } from '@/widgets/post-details';
import { useParams } from 'react-router';

export function PostPage() {
  const { postId = '' } = useParams();

  return (
    <PageContainer size="explore" className="md:pt-6">
      <div className="overflow-hidden rounded-xl border border-border">
        <PostDetails postId={postId} />
      </div>
    </PageContainer>
  );
}
