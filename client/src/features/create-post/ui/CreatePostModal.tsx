import type { Post } from '@/entities/post';
import { ROUTES } from '@/shared/config';
import { createPostClosed, selectIsCreatePostOpen } from '@/shared/model';
import { Modal } from '@/shared/ui';
import { useDispatch, useSelector } from 'react-redux';
import { generatePath, useNavigate } from 'react-router';
import { CreatePostForm } from './CreatePostForm';

export function CreatePostModal() {
  const isOpen = useSelector(selectIsCreatePostOpen);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const close = () => dispatch(createPostClosed());
  const goToProfile = (post: Post) => {
    navigate(generatePath(ROUTES.profile, { username: post.author.username }));
  };

  return (
    <Modal title="Create new post" hideHeader onClose={close} className="md:max-w-228">
      <CreatePostForm onCreated={goToProfile} />
    </Modal>
  );
}
