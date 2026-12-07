export type MessageStatus = 'sending' | 'failed';

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  recipientId: string;
  text: string;
  createdAt: string;
  status?: MessageStatus;
}

export interface MessagesPage {
  messages: Message[];
  nextCursor: string | null;
}
