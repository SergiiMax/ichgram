import { messageApi, type Message } from '@/entities/message';
import { baseApi, socket } from '@/shared/api';

const ACK_TIMEOUT = 10_000;

interface SendMessageArgs {
  conversationId: string;
  senderId: string;
  text: string;
  tempId: string;
}

type SendAck =
  | { ok: true; tempId?: string; message: Message }
  | { ok: false; error: { code: string; message: string } };

export const sendMessageApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    sendMessage: build.mutation<Message, SendMessageArgs>({
      async queryFn({ conversationId, text, tempId }) {
        try {
          const ack: SendAck = await socket
            .timeout(ACK_TIMEOUT)
            .emitWithAck('chat:send', { conversationId, text, tempId });
          if (ack.ok) return { data: ack.message };
          return { error: { status: 'CUSTOM_ERROR', error: ack.error.message } };
        } catch {
          return { error: { status: 'CUSTOM_ERROR', error: 'No response from the server' } };
        }
      },
      async onQueryStarted(
        { conversationId, senderId, text, tempId },
        { dispatch, queryFulfilled },
      ) {
        const updateMessages = (recipe: (messages: Message[]) => Message[]) =>
          dispatch(
            messageApi.util.updateQueryData('getMessages', conversationId, (draft) => {
              const firstPage = draft.pages[0];
              if (firstPage) firstPage.messages = recipe(firstPage.messages);
            }),
          );

        const optimistic: Message = {
          id: tempId,
          conversationId,
          senderId,
          recipientId: '',
          text,
          createdAt: new Date().toISOString(),
          status: 'sending',
        };
        updateMessages((messages) => [optimistic, ...messages]);

        try {
          const { data: message } = await queryFulfilled;
          updateMessages((messages) =>
            messages.some((item) => item.id === message.id)
              ? messages.filter((item) => item.id !== tempId)
              : messages.map((item) => (item.id === tempId ? message : item)),
          );
        } catch {
          updateMessages((messages) =>
            messages.map((item) => (item.id === tempId ? { ...item, status: 'failed' } : item)),
          );
        }
      },
    }),
  }),
});

export const { useSendMessageMutation } = sendMessageApi;
