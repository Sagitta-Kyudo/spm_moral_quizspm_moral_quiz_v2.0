import React from 'react';
import { LanguagePair } from '../types';
import DualLanguageText from './DualLanguageText';

interface ModalProps {
  isOpen: boolean;
  title: LanguagePair;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText: LanguagePair;
  cancelText: LanguagePair;
}

const Modal: React.FC<ModalProps> = ({ isOpen, title, onConfirm, onCancel, confirmText, cancelText }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-lg shadow-xl p-6 w-full max-w-sm text-center text-white">
        <DualLanguageText text={title} as="h2" className="text-xl font-bold mb-4" />
        <div className="flex justify-center space-x-4">
          <button
            onClick={onCancel}
            className="px-6 py-2 rounded-md bg-slate-600 hover:bg-slate-500 transition-colors"
          >
            <DualLanguageText text={cancelText} as="span" englishClassName="text-xs" />
          </button>
          <button
            onClick={onConfirm}
            className="px-6 py-2 rounded-md bg-red-600 text-white hover:bg-red-700 transition-colors"
          >
            <DualLanguageText text={confirmText} as="span" englishClassName="text-xs" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;