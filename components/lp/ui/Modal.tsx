'use client';

import React from 'react';
import Button from './Button';
import Link from './Link';
import { FaXTwitter } from 'react-icons/fa6';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4 relative">
        <Button
          onClick={onClose}
          variant="ghost"
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          ariaLabel="モーダルを閉じる"
        >
          <i className="fas fa-times" aria-hidden="true"></i>
        </Button>
        <div className="text-center">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-clock text-indigo-600 text-2xl" aria-hidden="true"></i>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">募集開始までお待ちください</h3>
          <p className="text-gray-600 mb-6">
            3期生の募集は間もなく開始予定です。最新情報は X（旧Twitter）でお知らせいたします。
          </p>
          <Link
            href="https://x.com/sora19ai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-all duration-300 !rounded-button"
            ariaLabel="Xアカウントをフォローして最新情報を受け取る"
          >
            <FaXTwitter className="mr-2 text-lg" aria-hidden="true" />
            X でフォロー
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Modal;