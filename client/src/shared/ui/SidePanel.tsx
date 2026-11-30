import { useEffect, type ReactNode } from 'react';

interface SidePanelProps {
  title: string;
  onClose: () => void;
  children?: ReactNode;
}

export function SidePanel({ title, onClose, children }: SidePanelProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-y-0 right-0 left-sidebar z-20 bg-overlay"
      />
      <section
        aria-label={title}
        className="fixed inset-y-0 left-sidebar z-30 flex w-panel flex-col rounded-r-2xl bg-white px-6 pt-7 shadow-lg"
      >
        <h2 className="mb-9 text-xl font-semibold">{title}</h2>
        {children}
      </section>
    </>
  );
}
