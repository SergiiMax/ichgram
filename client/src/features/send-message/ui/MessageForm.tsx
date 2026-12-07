import { useLayoutEffect, useRef, useState, type KeyboardEvent, type SubmitEvent } from 'react';
import { insertAtCursor } from '@/shared/lib';
import { EmojiButton } from '@/shared/ui';
import { useSendMessageMutation } from '../api/sendMessageApi';

const MAX_LENGTH = 1000;

interface MessageFormProps {
  conversationId: string;
  senderId: string;
}

export function MessageForm({ conversationId, senderId }: MessageFormProps) {
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState('');
  const [sendMessage] = useSendMessageMutation();
  const trimmed = text.trim();

  useLayoutEffect(() => {
    const field = fieldRef.current;
    if (!field) return;
    field.style.height = 'auto';
    field.style.height = `${field.scrollHeight}px`;
  }, [text]);

  const send = () => {
    if (!trimmed) return;
    void sendMessage({ conversationId, senderId, text: trimmed, tempId: crypto.randomUUID() });
    setText('');
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    send();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send();
    }
  };

  const insertEmoji = (emoji: string) => {
    const field = fieldRef.current;
    if (!field) return;
    const { value, cursor } = insertAtCursor(field, emoji);
    if (value.length > MAX_LENGTH) return;
    setText(value);
    requestAnimationFrame(() => {
      field.focus();
      field.setSelectionRange(cursor, cursor);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="px-4 pt-2 pb-4 md:px-5">
      <div className="flex items-end gap-3 rounded-3xl border border-border px-4 py-2.5">
        <EmojiButton onSelect={insertEmoji} />
        <textarea
          ref={fieldRef}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          maxLength={MAX_LENGTH}
          enterKeyHint="send"
          placeholder="Write message"
          aria-label="Write message"
          className="max-h-24 min-w-0 flex-1 resize-none bg-transparent py-0.5 text-sm placeholder:text-secondary focus:outline-none"
        />
        {trimmed && (
          <button
            type="submit"
            className="py-0.5 text-sm font-semibold text-primary hover:text-primary-hover"
          >
            Send
          </button>
        )}
      </div>
    </form>
  );
}
