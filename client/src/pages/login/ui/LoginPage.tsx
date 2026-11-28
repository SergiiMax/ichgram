import { Link } from 'react-router';
import { LoginForm } from '@/features/auth';
import { logoImage, phonesImage } from '@/shared/assets';
import { ROUTES } from '@/shared/config';
import { Card } from '@/shared/ui';

export function LoginPage() {
  return (
    <div className="flex items-center justify-center gap-8">
      <img
        src={phonesImage}
        alt="ICHgram on phones"
        width={380}
        height={581}
        className="hidden h-auto w-95 lg:block"
      />
      <div className="flex w-full max-w-87.5 flex-col gap-2.5">
        <Card className="flex flex-col items-center px-10 pt-9 pb-6">
          <img src={logoImage} alt="ICHgram" width={190} height={107} className="mb-6" />
          <LoginForm />
          <div className="my-4 flex w-full items-center gap-4">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs font-semibold text-secondary uppercase">or</span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <Link to={ROUTES.forgotPassword} className="mt-6 text-xs text-link">
            Forgot password?
          </Link>
        </Card>
        <Card className="py-5 text-center text-sm">
          Don't have an account?{' '}
          <Link to={ROUTES.register} className="font-semibold text-primary">
            Sign up
          </Link>
        </Card>
      </div>
    </div>
  );
}
