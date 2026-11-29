import { useParams } from 'react-router';
import { ResetPasswordForm } from '@/features/auth';
import { lockImage } from '@/shared/assets';
import { Card } from '@/shared/ui';

export function ResetPasswordPage() {
  const { token = '' } = useParams();

  return (
    <Card className="flex max-w-97 flex-col items-center self-start px-11 pt-6 pb-10 text-center">
      <img src={lockImage} alt="" width={96} height={96} className="mb-4" />
      <h1 className="mb-2 text-base font-semibold">Create a new password</h1>
      <p className="mb-4 text-sm text-secondary">
        Your new password must be at least 8 characters long.
      </p>
      <ResetPasswordForm token={token} />
    </Card>
  );
}
