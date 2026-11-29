import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { getErrorMessage } from '@/shared/api';
import { Button, Input } from '@/shared/ui';
import { useForgotPasswordMutation } from '../api/authApi';
import { forgotPasswordSchema, type ForgotPasswordValues } from '../model/passwordSchemas';

export function ForgotPasswordForm() {
  const [sendResetLink, { isLoading, data: successMessage }] = useForgotPasswordMutation();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({ resolver: zodResolver(forgotPasswordSchema) });

  const onSubmit = async (values: ForgotPasswordValues) => {
    try {
      await sendResetLink(values).unwrap();
    } catch (error) {
      setError('root', { message: getErrorMessage(error) });
    }
  };

  if (successMessage) {
    return <p className="text-center text-sm text-secondary">{successMessage}</p>;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex w-full flex-col gap-4">
      <Input
        placeholder="Email or Username"
        autoComplete="username"
        error={errors.login?.message}
        {...register('login')}
      />
      <Button type="submit" isLoading={isLoading} className="w-full">
        Reset your password
      </Button>
      {errors.root && <p className="text-center text-xs text-error">{errors.root.message}</p>}
    </form>
  );
}
