import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { getErrorCode, getErrorMessage } from '@/shared/api';
import { Button, Input } from '@/shared/ui';
import { useRegisterMutation } from '../api/authApi';
import { registerSchema, type RegisterValues } from '../model/registerSchema';

export function RegisterForm() {
  const [registerUser, { isLoading }] = useRegisterMutation();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (values: RegisterValues) => {
    try {
      await registerUser(values).unwrap();
    } catch (error) {
      const code = getErrorCode(error);
      if (code === 'EMAIL_TAKEN') {
        setError('email', { message: 'This email is already taken.' });
      } else if (code === 'USERNAME_TAKEN') {
        setError('username', { message: 'This username is already taken.' });
      } else {
        setError('root', { message: getErrorMessage(error) });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex w-full flex-col gap-2">
      <Input
        placeholder="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        placeholder="Full Name"
        autoComplete="name"
        error={errors.fullName?.message}
        {...register('fullName')}
      />
      <Input
        placeholder="Username"
        autoComplete="username"
        error={errors.username?.message}
        {...register('username')}
      />
      <Input
        type="password"
        placeholder="Password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register('password')}
      />
      <p className="mt-2 text-center text-xs text-secondary">
        People who use our service may have uploaded your contact information to ICHgram.{' '}
        <span className="text-link">Learn More</span>
      </p>
      <p className="text-center text-xs text-secondary">
        By signing up, you agree to our <span className="text-link">Terms</span>,{' '}
        <span className="text-link">Privacy Policy</span> and{' '}
        <span className="text-link">Cookies Policy</span>.
      </p>
      <Button type="submit" isLoading={isLoading} className="mt-2 w-full">
        Sign up
      </Button>
      {errors.root && <p className="text-center text-xs text-error">{errors.root.message}</p>}
    </form>
  );
}
