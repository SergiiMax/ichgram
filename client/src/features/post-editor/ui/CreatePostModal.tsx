import { useDispatch, useSelector } from 'react-redux';
import { generatePath, useNavigate } from 'react-router';
import { ROUTES } from '@/shared/config';
import { createPostClosed, selectIsCreatePostOpen } from '@/shared/model';
import { Modal } from '@/shared/ui';
import { useCreatePostMutation } from '../api/createPostApi';
import { PostForm, type PostFormValues } from './PostForm';

export function CreatePostModal() {
  const isOpen = useSelector(selectIsCreatePostOpen);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [createPost, { isLoading }] = useCreatePostMutation();

  if (!isOpen) return null;

  const handleSubmit = async ({ file, caption }: PostFormValues) => {
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    formData.append('caption', caption);

    const post = await createPost(formData).unwrap();
    navigate(generatePath(ROUTES.profile, { username: post.author.username }));
  };

  return (
    <Modal
      title="Create new post"
      hideHeader
      onClose={() => dispatch(createPostClosed())}
      className="md:max-w-228"
    >
      <PostForm
        title="Create new post"
        submitLabel="Share"
        isSubmitting={isLoading}
        onSubmit={handleSubmit}
      />
    </Modal>
  );
}
