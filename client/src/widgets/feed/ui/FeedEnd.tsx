import { seenAllIcon } from '@/shared/assets';

export function FeedEnd() {
  return (
    <div className="flex flex-col items-center py-12 text-center">
      <img src={seenAllIcon} alt="" width={80} height={80} />
      <p className="mt-4 text-base">You&apos;ve seen all the updates</p>
      <p className="mt-1 text-xs text-secondary">You have viewed all new publications</p>
    </div>
  );
}
