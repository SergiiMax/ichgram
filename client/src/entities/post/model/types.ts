import type { UserPreview } from '@/entities/user/@x/post';

export interface PostImage {
  small: string;
  medium: string;
  large: string;
  width: number;
  height: number;
  dominantColor: string;
}

export interface Post {
  id: string;
  caption: string;
  image: PostImage;
  likesCount: number;
  commentsCount: number;
  createdAt: string;
  author: UserPreview;
  isLiked: boolean;
}

export interface PostsPage {
  posts: Post[];
  nextCursor: string | null;
}
