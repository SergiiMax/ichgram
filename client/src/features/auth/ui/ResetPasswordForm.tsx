import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { getErrorMessage } from '@/shared/api';
import { ROUTES } from '@/shared/config';
import { Button, Input } from '@/shared/ui';
import { useResetPasswordMutation } from '../api/authApi';
import { resetPasswordSchema, type ResetPasswordValues } from '../model/passwordSchemas';

interface ResetPasswordFormProps {
  token: string;
}

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const [resetPassword, { isLoading, data: successMessage }] = useResetPasswordMutation();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ResetPasswordValues>({ resolver: zodResolver(resetPasswordSchema) });

  const onSubmit = async ({ password }: ResetPasswordValues) => {
    try {
      await resetPassword({ token, password }).unwrap();
    } catch (error) {
      setError('root', { message: getErrorMessage(error) });
    }
  };

  if (successMessage) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="text-sm text-secondary">{successMessage}</p>
        <Link to={ROUTES.login} className="text-sm font-semibold text-primary">
          Log in
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex w-full flex-col gap-2">
      <Input
        type="password"
        placeholder="New password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register('password')}
      />
      <Input
        type="password"
        placeholder="Confirm new password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />
      <Button type="submit" isLoading={isLoading} className="mt-2 w-full">
        Save new password
      </Button>
      {errors.root && (
        <div className="flex flex-col items-center gap-2 text-center text-xs">
          <p className="text-error">{errors.root.message}</p>
          <Link to={ROUTES.forgotPassword} className="text-link">
            Request a new link
          </Link>
        </div>
      )}
    </form>
  );
}
