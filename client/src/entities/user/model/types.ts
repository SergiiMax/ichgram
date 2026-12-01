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

export interface FollowListUser extends UserPreview {
  isFollowing: boolean;
}

export interface FollowListPage {
  users: FollowListUser[];
  nextCursor: string | null;
}

export type FollowListType = 'followers' | 'following';

export interface FollowListArgs {
  username: string;
  type: FollowListType;
}
