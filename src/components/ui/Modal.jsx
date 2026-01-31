import React from 'react';

const Modal = ({ isOpen, onClose, title, children, size = 'md', showCloseButton = true, backdropDismiss = true }) => {
  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '3xl': 'max-w-3xl',
    '4xl': 'max-w-4xl',
    '5xl': 'max-w-5xl',
    full: 'max-w-full'
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 backdrop-blur-xl"
      onClick={backdropDismiss ? onClose : undefined}
    >
      <div
        className={`glass-dark backdrop-blur-xl border border-white/10 rounded-2xl shadow-glass w-full ${sizeClasses[size]} max-h-[90vh] overflow-hidden flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || (onClose && showCloseButton)) && (
          <div className="flex items-center justify-between p-6 border-b border-white/10 rounded-t-2xl">
            {title && <h3 className="text-lg font-semibold text-gray-200">{title}</h3>}
            {onClose && showCloseButton && (
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors duration-300 glass-hover glass"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-6 text-gray-300">
          {children}
        </div>
        {onClose && !showCloseButton && (
          <div className="p-4 border-t border-white/10">
            <button
              onClick={onClose}
              className="w-full py-2.5 px-4 glass backdrop-blur-lg border border-white/20 text-gray-300 hover:bg-white/10 rounded-lg font-medium transition-colors duration-300 glass-hover"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;