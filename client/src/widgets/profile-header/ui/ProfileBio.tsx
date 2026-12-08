import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/shared/lib';

interface ProfileBioProps {
  text: string;
}

export function ProfileBio({ text }: ProfileBioProps) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isClamped, setIsClamped] = useState(false);

  useLayoutEffect(() => {
    const element = textRef.current;
    if (!element || isExpanded) return;
    setIsClamped(element.scrollHeight > element.clientHeight);
  }, [text, isExpanded]);

  return (
    <div>
      <p
        ref={textRef}
        className={cn('whitespace-pre-line wrap-break-word', !isExpanded && 'line-clamp-3')}
      >
        {text}
      </p>
      {isClamped && !isExpanded && (
        <button type="button" onClick={() => setIsExpanded(true)} className="text-secondary">
          more
        </button>
      )}
    </div>
  );
}
