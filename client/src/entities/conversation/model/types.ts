import type { UserPreview } from '@/entities/user/@x/conversation';

export interface LastMessage {
  text: string;
  senderId: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  user: UserPreview;
  lastMessage: LastMessage | null;
  updatedAt: string;
}
