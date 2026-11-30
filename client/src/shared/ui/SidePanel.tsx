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
        className="fixed inset-y-0 right-0 left-sidebar-narrow z-20 hidden bg-overlay md:block lg:left-sidebar"
      />
      <section
        aria-label={title}
        className="fixed inset-0 z-50 flex flex-col bg-white px-4 pt-4 md:right-auto md:left-sidebar-narrow md:z-30 md:w-panel md:rounded-r-2xl md:px-6 md:pt-7 md:shadow-lg lg:left-sidebar"
      >
        <div className="mb-6 flex items-center justify-between md:mb-9">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-8 items-center justify-center rounded-full text-xl hover:bg-surface-muted md:hidden"
          >
            ×
          </button>
        </div>
        {children}
      </section>
    </>
  );
}
