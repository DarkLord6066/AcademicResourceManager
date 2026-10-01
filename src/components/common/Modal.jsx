import React from 'react';
import Sheet from '../ui/Sheet';

export default function Modal({ isOpen, onClose, title, children, maxWidth = 'max-w-2xl' }) {
  return (
    <Sheet
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      maxWidth={maxWidth}
    >
      {children}
    </Sheet>
  );
}
