export interface UserPreview {
  id: string;
  username: string;
  fullName: string;
  avatarUrl: string | null;
}

export interface Profile extends UserPreview {
  bio: string;
  website: string;
  postsCount: number;
  followersCount: number;
  followingCount: number;
  createdAt: string;
  isMe: boolean;
  isFollowing: boolean;
}
