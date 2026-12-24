import { useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface Props {
  label: string;
  className: string;
  onClose: () => void;
  children: ReactNode;
}

// Native modal dialogs make the underlying route inert and handle stacked focus scopes.
export default function Dialog({ label, className, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const opener = document.activeElement as HTMLElement | null;
    el.showModal();
    el.querySelector<HTMLElement>('[data-initial]')?.focus({ preventScroll: true });
    return () => {
      el.close();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <dialog ref={ref} aria-label={label} className={'dialog ' + className}
      onCancel={event => { event.preventDefault(); event.stopPropagation(); onClose(); }}
      onClick={event => {
        event.stopPropagation();
        if (event.target !== ref.current) return;
        const box = ref.current.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right ||
            event.clientY < box.top || event.clientY > box.bottom) onClose();
      }}>
      {children}
    </dialog>,
    document.body,
  );
}
