import { postModalClosed, selectPostModalId } from '@/shared/model';
import { Modal } from '@/shared/ui';
import { useDispatch, useSelector } from 'react-redux';
import { PostDetails } from './PostDetails';

export function PostModal() {
  const postId = useSelector(selectPostModalId);
  const dispatch = useDispatch();

  if (!postId) return null;

  return (
    <Modal
      title="Post"
      hideHeader
      onClose={() => dispatch(postModalClosed())}
      className="md:max-w-[57rem]"
    >
      <PostDetails postId={postId} />
    </Modal>
  );
}
