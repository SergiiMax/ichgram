import type { CurrentUser } from '@/entities/viewer';
import { generatePath, useNavigate } from 'react-router';
import { useUpdateProfileMutation } from '../api/editProfileApi';
import { useForm, useWatch } from 'react-hook-form';
import { editProfileSchema, type EditProfileValues } from '../model/editProfileSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { ROUTES } from '@/shared/config';
import { getErrorCode, getErrorMessage } from '@/shared/api';
import { Button, Input } from '@/shared/ui';

const BIO_MAX = 150;
const FIELD_CLASSES = 'h-10 rounded-xl bg-white px-4 text-base';
const LABEL_CLASSES = 'flex flex-col gap-2 text-base font-semibold';

interface EditProfileFormProps {
  user: CurrentUser;
}

export function EditProfileForm({ user }: EditProfileFormProps) {
  const navigate = useNavigate();
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();
  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isDirty },
  } = useForm<EditProfileValues>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      fullName: user.fullName,
      username: user.username,
      website: user.website,
      bio: user.bio,
    },
  });
  const bio = useWatch({ control, name: 'bio' });

  const onSubmit = async (values: EditProfileValues) => {
    try {
      const updated = await updateProfile(values).unwrap();
      navigate(generatePath(ROUTES.profile, { username: updated.username }));
    } catch (error) {
      if (getErrorCode(error) === 'USERNAME_TAKEN') {
        setError('username', { message: 'This username is already taken.' });
      } else {
        setError('root', { message: getErrorMessage(error) });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 flex flex-col gap-6">
      <label className={LABEL_CLASSES}>
        Full name
        <Input
          autoComplete="name"
          error={errors.fullName?.message}
          className={FIELD_CLASSES}
          {...register('fullName')}
        />
      </label>
      <label className={LABEL_CLASSES}>
        Username
        <Input
          autoComplete="username"
          error={errors.username?.message}
          className={FIELD_CLASSES}
          {...register('username')}
        />
      </label>
      <label className={LABEL_CLASSES}>
        Website
        <Input
          type="url"
          placeholder="https://example.com"
          error={errors.website?.message}
          className={FIELD_CLASSES}
          {...register('website')}
        />
      </label>
      <label className={LABEL_CLASSES}>
        About
        <span className="relative font-normal">
          <textarea
            rows={3}
            maxLength={BIO_MAX}
            aria-invalid={errors.bio ? true : undefined}
            className="w-full resize-none rounded-xl border border-border px-4 pt-2 pb-6 focus:border-secondary focus:outline-none aria-invalid:border-error"
            {...register('bio')}
          />
          <span className="absolute right-4 bottom-2 text-xs text-secondary">
            {bio.length} / {BIO_MAX}
          </span>
        </span>
        {errors.bio && <span className="text-xs font-normal text-error">{errors.bio.message}</span>}
      </label>

      <Button
        type="submit"
        isLoading={isLoading}
        disabled={!isDirty}
        className="mt-10 w-full md:w-67"
      >
        Save
      </Button>
      {errors.root && <p className="text-xs text-error">{errors.root.message}</p>}
    </form>
  );
}
