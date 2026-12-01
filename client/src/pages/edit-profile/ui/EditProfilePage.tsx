import { useGetMeQuery } from '@/entities/viewer';
import { AvatarUpload, EditProfileForm } from '@/features/edit-profile';
import { PageContainer } from '@/shared/ui';

export function EditProfilePage() {
  const { data: me } = useGetMeQuery();

  if (!me) return null;

  return (
    <PageContainer size="form" className="md:pt-6">
      <h1 className="mb-8 text-xl font-semibold md:mb-11">Edit profile</h1>
      <AvatarUpload user={me} />
      <EditProfileForm user={me} />
    </PageContainer>
  );
}
