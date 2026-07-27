'use client';

import React from 'react';

export const GameLogo: React.FC = () => {
  return (
    <div className="flex items-center gap-2 select-none">
      {/* Pixel Art Crown Icon */}
      <div className="w-6 h-6 flex items-center justify-center bg-accent text-dominant rounded-xs font-bold text-[14px] shadow-[2px_2px_0px_#000000]">
        ♔
      </div>
      <div className="flex flex-col">
        <span className="font-pixel text-[12px] text-accent tracking-wider drop-shadow-[2px_2px_0px_#000000]">
          LAST KINGS
        </span>
        <span className="font-pixel text-[8px] text-gray-400 tracking-widest">
          BARBEARIA
        </span>
      </div>
    </div>
  );
};
