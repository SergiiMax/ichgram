import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from 'react';
import { cn } from '@/shared/lib';

interface ModalProps {
  title: string;
  onClose: () => void;
  children?: ReactNode;
  hideHeader?: boolean;
  className?: string;
}

export function Modal({ title, onClose, children, hideHeader = false, className }: ModalProps) {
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
      className={cn(
        'm-auto w-full max-w-[calc(100%-2rem)] rounded-xl bg-white backdrop:bg-overlay sm:max-w-100',
        className,
      )}
    >
      {hideHeader ? (
        <>
          {children}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="fixed top-3 right-4 text-3xl text-white"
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
