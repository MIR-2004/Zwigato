import React from 'react';
import { X } from 'lucide-react';
import { GlassBox } from '@gourmet/ui';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg/70 backdrop-blur-md animate-fade-in">
      <GlassBox intensity="high" className="w-full max-w-lg overflow-hidden border border-white/10 animate-scale-up">
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/5">
          <h3 className="font-display text-xl font-semibold text-on-surface">{title}</h3>
          <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[70vh]">
          {children}
        </div>
      </GlassBox>
    </div>
  );
};

export default Modal;
