import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { getErrorMessage } from '@/shared/api';
import { Button, Input } from '@/shared/ui';
import { useLoginMutation } from '../api/authApi';
import { loginSchema, type LoginValues } from '../model/loginSchema';

export function LoginForm() {
  const [loginUser, { isLoading }] = useLoginMutation();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginValues) => {
    try {
      await loginUser(values).unwrap();
    } catch (error) {
      setError('root', { message: getErrorMessage(error) });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex w-full flex-col gap-2">
      <Input
        placeholder="Username, or email"
        autoComplete="username"
        error={errors.login?.message}
        {...register('login')}
      />
      <Input
        type="password"
        placeholder="Password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register('password')}
      />
      <Button type="submit" isLoading={isLoading} className="mt-2 w-full">
        Log in
      </Button>
      {errors.root && <p className="text-center text-xs text-error">{errors.root.message}</p>}
    </form>
  );
}
