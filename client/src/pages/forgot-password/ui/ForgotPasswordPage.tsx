import { Link } from 'react-router';
import { ForgotPasswordForm } from '@/features/auth';
import { lockImage } from '@/shared/assets';
import { ROUTES } from '@/shared/config';
import { Card } from '@/shared/ui';

export function ForgotPasswordPage() {
  return (
    <Card className="flex max-w-97 flex-col items-center self-start">
      <div className="flex w-full flex-col items-center px-11 pt-6 pb-20 text-center">
        <img src={lockImage} alt="" width={96} height={96} className="mb-4" />
        <h1 className="mb-2 text-base font-semibold">Trouble logging in?</h1>
        <p className="mb-4 text-sm text-secondary">
          Enter your email or username and we'll send you a link to get back into your account.
        </p>
        <ForgotPasswordForm />
        <div className="mt-15 mb-4 flex w-full items-center gap-4">
          <span className="h-px flex-1 bg-border" />
          <span className="text-xs font-semibold text-secondary uppercase">or</span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <Link to={ROUTES.register} className="text-sm font-semibold">
          Create new account
        </Link>
      </div>
      <Link
        to={ROUTES.login}
        className="w-full border-t border-border bg-surface-input py-3 text-center text-sm font-semibold"
      >
        Back to login
      </Link>
    </Card>
  );
}
