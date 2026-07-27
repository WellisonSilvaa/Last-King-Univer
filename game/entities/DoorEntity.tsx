'use client';

import React, { useState } from 'react';
import { useTick } from '@pixi/react';

interface DoorEntityProps {
  x: number;
  y: number;
  width: number;
  height: number;
  isOpen: boolean;
  onClick?: () => void;
}

export const DoorEntity: React.FC<DoorEntityProps> = ({
  x,
  y,
  width,
  height,
  isOpen,
  onClick,
}) => {
  const [doorOffset, setDoorOffset] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Smooth sliding animation for the door when opening
  useTick((ticker) => {
    const delta = ticker.deltaTime;
    if (isOpen) {
      // Slide open to the right
      setDoorOffset((prev) => Math.min(prev + 4 * delta, width * 0.8));
    } else {
      setDoorOffset((prev) => Math.max(prev - 4 * delta, 0));
    }
  });

  return (
    <pixiContainer
      x={x}
      y={y}
      eventMode="static"
      cursor="pointer"
      onPointerOver={() => setIsHovered(true)}
      onPointerOut={() => setIsHovered(false)}
      onClick={onClick}
      onPointerDown={onClick}
    >
      {/* Frame / Doorway Background (Dark Interior doorway cut) */}
      <pixiGraphics
        draw={(g) => {
          g.clear();
          g.beginFill(0x05040a);
          g.drawRect(0, 0, width, height);
          g.endFill();
        }}
      />

      {/* Sliding Pixel Door Panel */}
      <pixiGraphics
        x={doorOffset}
        draw={(g) => {
          g.clear();
          // Door panel texture / color with hover outline
          g.beginFill(isHovered ? 0xc9a84c : 0x2c1d11);
          g.drawRect(0, 0, width, height);
          g.endFill();

          // Door window frame / handle detail
          g.beginFill(0x191009);
          g.drawRect(4, 4, width - 8, height / 2);
          g.endFill();
        }}
      />
    </pixiContainer>
  );
};
