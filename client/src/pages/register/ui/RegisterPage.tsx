import { Link } from 'react-router';
import { RegisterForm } from '@/features/auth';
import { logoImage } from '@/shared/assets';
import { ROUTES } from '@/shared/config';
import { Card } from '@/shared/ui';

export function RegisterPage() {
  return (
    <div className="flex w-full max-w-87.5 flex-col gap-2.5">
      <Card className="flex flex-col items-center px-10 pt-9 pb-6">
        <img src={logoImage} alt="ICHgram" width={190} height={107} className="mb-3" />
        <p className="mb-6 text-center text-base font-semibold text-secondary">
          Sign up to see photos and videos from your friends.
        </p>
        <RegisterForm />
      </Card>
      <Card className="py-5 text-center text-sm">
        Have an account?{' '}
        <Link to={ROUTES.login} className="font-semibold text-primary">
          Log in
        </Link>
      </Card>
    </div>
  );
}
