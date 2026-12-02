import type { UserPreview } from '@/entities/user/@x/comment';

export interface Comment {
  id: string;
  text: string;
  likesCount: number;
  createdAt: string;
  author: UserPreview;
  isLiked: boolean;
}

export interface CommentsPage {
  comments: Comment[];
  nextCursor: string | null;
}
