import type { UserPreview } from '@/entities/user/@x/notification';

export type NotificationType = 'like' | 'comment' | 'follow';

export interface Notification {
  id: string;
  type: NotificationType;
  read: boolean;
  createdAt: string;
  sender: UserPreview & { isFollowing: boolean };
  post: { id: string; imageUrl: string } | null;
  commentId: string | null;
}

export interface NotificationsPage {
  notifications: Notification[];
  nextCursor: string | null;
}
