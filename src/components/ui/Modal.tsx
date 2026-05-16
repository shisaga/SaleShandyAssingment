import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  width?: string;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  width = '520px',
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      ref={overlayRef}
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-sp-5 bg-black/60 backdrop-blur-sm animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-h-[90vh] bg-bg-3 border border-border-2 rounded-r-xl overflow-y-auto shadow-2xl animate-scale-in"
        style={{ maxWidth: width }}
        aria-modal="true"
      >
        {title && (
          <div className="flex items-center justify-between p-sp-6 border-b border-border sticky top-0 bg-bg-3 z-10">
            <h2 className="text-fs-lg font-bold text-text">{title}</h2>
            <button
              className="p-2 rounded-r-md text-text-2 hover:bg-surface hover:text-text transition-all"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>
        )}

        <div className="p-sp-6">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;