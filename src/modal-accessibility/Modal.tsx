import React, { useEffect, useRef, useCallback } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  description?: string;
  size?: 'small' | 'medium' | 'large';
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  description,
  size = 'medium',
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Gerenciamento de foco
  useEffect(() => {
    if (isOpen) {
      // Salva o elemento ativo antes de abrir o modal
      previousActiveElement.current = document.activeElement as HTMLElement;

      // Foca no modal
      if (modalRef.current) {
        modalRef.current.focus();
      }

      // Previne scroll do body
      document.body.style.overflow = 'hidden';

      // Adiciona listener para Escape
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };

      document.addEventListener('keydown', handleEscape);

      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = 'unset';

        // Restaura o foco
        if (previousActiveElement.current) {
          previousActiveElement.current.focus();
        }
      };
    }
  }, [isOpen, onClose]);

  // Trap de foco dentro do modal
  const handleTabKey = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Tab') {
      const focusableElements = modalRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );

      if (!focusableElements || focusableElements.length === 0) return;

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[
        focusableElements.length - 1
      ] as HTMLElement;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }
  }, []);

  // Handler para clique no overlay
  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === overlayRef.current) {
        onClose();
      }
    },
    [onClose]
  );

  if (!isOpen) return null;

  const sizeClasses = {
    small: 'max-w-md',
    medium: 'max-w-lg',
    large: 'max-w-2xl',
  };

  return (
    <div
      ref={overlayRef}
      className="modal-overlay"
      onClick={handleOverlayClick}
      role="presentation"
    >
      <div
        ref={modalRef}
        className={`modal ${sizeClasses[size]}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby={description ? 'modal-description' : undefined}
        tabIndex={-1}
        onKeyDown={handleTabKey}
      >
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">
            {title}
          </h2>
          <button
            type="button"
            className="close-button"
            onClick={onClose}
            aria-label="Fechar modal"
          >
            ✕
          </button>
        </div>

        {description && (
          <div id="modal-description" className="modal-description">
            {description}
          </div>
        )}

        <div className="modal-content">{children}</div>

        <style jsx>{`
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            z-index: 1000;
          }

          .modal {
            background: white;
            border-radius: 8px;
            box-shadow:
              0 20px 25px -5px rgba(0, 0, 0, 0.1),
              0 10px 10px -5px rgba(0, 0, 0, 0.04);
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            outline: none;
          }

          .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 24px 16px;
            border-bottom: 1px solid #e5e7eb;
          }

          .modal-title {
            margin: 0;
            font-size: 18px;
            font-weight: 600;
            color: #111827;
          }

          .close-button {
            background: none;
            border: none;
            font-size: 20px;
            color: #6b7280;
            cursor: pointer;
            padding: 8px;
            border-radius: 6px;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
          }

          .close-button:hover {
            background-color: #f3f4f6;
            color: #374151;
          }

          .close-button:focus {
            outline: 2px solid #3b82f6;
            outline-offset: 2px;
          }

          .modal-description {
            padding: 0 24px 16px;
            color: #6b7280;
            font-size: 14px;
            line-height: 1.5;
          }

          .modal-content {
            padding: 0 24px 24px;
          }

          /* Responsividade */
          @media (max-width: 640px) {
            .modal-overlay {
              padding: 16px;
            }

            .modal {
              max-height: 95vh;
            }

            .modal-header {
              padding: 16px 20px 12px;
            }

            .modal-content {
              padding: 0 20px 20px;
            }
          }
        `}</style>
      </div>
    </div>
  );
};

export default Modal;
