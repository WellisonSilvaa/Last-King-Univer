'use client';

import React, { useState, useEffect } from 'react';
import * as PIXI from 'pixi.js';

export type TimeOfDay = 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';

interface TimeSystemProps {
  children?: React.ReactNode;
  overrideTime?: TimeOfDay;
}

export const TimeSystem: React.FC<TimeSystemProps> = ({ children, overrideTime }) => {
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('MORNING');

  useEffect(() => {
    if (overrideTime) {
      setTimeOfDay(overrideTime);
      return;
    }

    const updateTime = () => {
      const hour = new Date().getHours();
      if (hour >= 6 && hour < 12) {
        setTimeOfDay('MORNING');
      } else if (hour >= 12 && hour < 17) {
        setTimeOfDay('AFTERNOON');
      } else if (hour >= 17 && hour < 20) {
        setTimeOfDay('EVENING');
      } else {
        setTimeOfDay('NIGHT');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, [overrideTime]);

  // Color tint mapping for different times of day
  const getTint = () => {
    switch (timeOfDay) {
      case 'MORNING':
        return 0xfff8e7; // Warm soft sunlight
      case 'AFTERNOON':
        return 0xffffff; // Bright full day
      case 'EVENING':
        return 0xffb07c; // Sunset orange
      case 'NIGHT':
      default:
        return 0x556699; // Dark blue night
    }
  };

  return (
    <pixiContainer tint={getTint()}>
      {children}
    </pixiContainer>
  );
};
