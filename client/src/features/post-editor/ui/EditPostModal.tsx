import { skipToken } from '@reduxjs/toolkit/query';
import { useDispatch, useSelector } from 'react-redux';
import { useGetPostQuery } from '@/entities/post';
import { editPostClosed, selectEditPostId } from '@/shared/model';
import { Modal, Spinner } from '@/shared/ui';
import { useUpdatePostMutation } from '../api/editPostApi';
import { PostForm, type PostFormValues } from './PostForm';

export function EditPostModal() {
  const postId = useSelector(selectEditPostId);
  const dispatch = useDispatch();
  const { data: post } = useGetPostQuery(postId ?? skipToken);
  const [updatePost, { isLoading }] = useUpdatePostMutation();

  if (!postId) return null;

  const close = () => dispatch(editPostClosed());

  const handleSubmit = async ({ file, caption }: PostFormValues) => {
    const formData = new FormData();
    if (file) formData.append('image', file);
    formData.append('caption', caption);

    await updatePost({ postId, body: formData }).unwrap();
    close();
  };

  return (
    <Modal title="Edit post" hideHeader onClose={close} className="md:max-w-228">
      {post ? (
        <PostForm
          title="Edit post"
          submitLabel="Save"
          initialImageUrl={post.image.medium}
          initialCaption={post.caption}
          isSubmitting={isLoading}
          onSubmit={handleSubmit}
        />
      ) : (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      )}
    </Modal>
  );
}
