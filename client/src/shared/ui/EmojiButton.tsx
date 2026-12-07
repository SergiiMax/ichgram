import { lazy, Suspense, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { emojiIcon } from '@/shared/assets';
import { cn } from '@/shared/lib';
import { Spinner } from './Spinner';

const EmojiPickerPanel = lazy(() =>
  import('./EmojiPickerPanel').then((module) => ({ default: module.EmojiPickerPanel })),
);

interface EmojiButtonProps {
  onSelect: (emoji: string) => void;
  placement?: 'top' | 'bottom';
  size?: number;
}

export function EmojiButton({ onSelect, placement = 'top', size = 24 }: EmojiButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      event.stopPropagation();
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} onKeyDown={handleKeyDown} className="relative flex">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label="Add emoji"
        aria-expanded={isOpen}
        className="hover:opacity-60"
      >
        <img src={emojiIcon} alt="" width={size} height={size} />
      </button>
      {isOpen && (
        <div
          onKeyDown={(event) => {
            if (event.key === 'Enter') event.preventDefault();
          }}
          className={cn(
            'absolute left-0 z-10',
            placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
          )}
        >
          <Suspense
            fallback={
              <div className="flex h-80 w-72 items-center justify-center rounded-xl border border-border bg-white shadow-lg">
                <Spinner />
              </div>
            }
          >
            <EmojiPickerPanel onSelect={onSelect} />
          </Suspense>
        </div>
      )}
    </div>
  );
}
