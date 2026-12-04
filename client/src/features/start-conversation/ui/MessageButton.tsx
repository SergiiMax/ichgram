import { generatePath, useNavigate } from 'react-router';
import { ROUTES } from '@/shared/config';
import { Button } from '@/shared/ui';
import { useStartConversationMutation } from '../api/startConversationApi';

interface MessageButtonProps {
  userId: string;
  className?: string;
}

export function MessageButton({ userId, className }: MessageButtonProps) {
  const navigate = useNavigate();
  const [startConversation, { isLoading }] = useStartConversationMutation();

  const handleClick = async () => {
    try {
      const conversation = await startConversation(userId).unwrap();
      navigate(generatePath(ROUTES.conversation, { conversationId: conversation.id }));
    } catch {
      // the button becomes active again - the user can retry
    }
  };

  return (
    <Button variant="secondary" disabled={isLoading} onClick={handleClick} className={className}>
      Message
    </Button>
  );
}
