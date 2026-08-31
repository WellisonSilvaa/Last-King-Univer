'use client';

import React from 'react';

export const GameLogo: React.FC = () => {
  return (
    <div className="flex items-center gap-1.5 select-none">
      {/* Pixel Art Crown Icon */}
      <div className="w-6 h-6 flex items-center justify-center bg-[#C9A84C] text-black font-bold text-sm shadow-[2px_2px_0px_#000000]">
        👑
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-pixel text-[10px] sm:text-[12px] text-[#C9A84C] tracking-wider drop-shadow-[1px_1px_0px_#000000]">
          LAST KINGS
        </span>
        <span className="hidden xs:block font-pixel text-[6.5px] sm:text-[7.5px] text-gray-400 tracking-widest mt-0.5">
          BARBEARIA
        </span>
      </div>
    </div>
  );
};

