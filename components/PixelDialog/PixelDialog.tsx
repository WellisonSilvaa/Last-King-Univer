'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dialogVariants } from '@/lib/animations';
import { PixelButton } from '@/components/PixelButton/PixelButton';
import { X } from 'lucide-react';

interface PixelDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const PixelDialog: React.FC<PixelDialogProps> = ({
  isOpen,
  onClose,
  title,
  children,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <motion.div
            variants={dialogVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-lg pixel-box relative p-4 flex flex-col gap-4 text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b-2 border-accent/40 pb-2">
              <h2 className="text-[14px] font-pixel text-accent uppercase tracking-wide">
                {title || 'MENSAGEM DO REINO'}
              </h2>
              <PixelButton
                variant="destructive"
                size="sm"
                onClick={onClose}
                aria-label="Fechar"
              >
                <X size={14} />
              </PixelButton>
            </div>

            {/* Content Body */}
            <div className="text-[12px] leading-relaxed text-gray-200 py-2">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
