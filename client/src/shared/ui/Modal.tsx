import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from 'react';
import { cn } from '@/shared/lib';

type ModalSize = 'sm' | 'lg';

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: 'm-auto w-full max-w-[calc(100%-2rem)] rounded-xl sm:max-w-100',
  lg: 'm-0 h-dvh max-h-none w-full max-w-none md:m-auto md:h-auto md:max-h-[calc(100dvh-2rem)] md:max-w-228 md:rounded-xl',
};

interface ModalProps {
  title: string;
  onClose: () => void;
  children?: ReactNode;
  hideHeader?: boolean;
  size?: ModalSize;
  className?: string;
}

export function Modal({
  title,
  onClose,
  children,
  hideHeader = false,
  size = 'sm',
  className,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={hideHeader ? undefined : titleId}
      aria-label={hideHeader ? title : undefined}
      onClose={onClose}
      onClick={handleClick}
      className={cn('bg-white backdrop:bg-overlay', SIZE_CLASSES[size], className)}
    >
      {hideHeader ? (
        <>
          {children}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="fixed top-2 left-2 z-10 flex size-9 items-center justify-center rounded-full bg-white/80 text-2xl md:top-3 md:right-4 md:left-auto md:size-auto md:bg-transparent md:text-3xl md:text-white"
          >
            ×
          </button>
        </>
      ) : (
        <>
          <div className="relative border-b border-border py-3 text-center">
            <h2 id={titleId} className="font-semibold">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-xl hover:bg-surface-muted"
            >
              ×
            </button>
          </div>
          <div className="max-h-100 overflow-y-auto">{children}</div>
        </>
      )}
    </dialog>
  );
}
