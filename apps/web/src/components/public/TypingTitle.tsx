'use client';

import React, { useEffect, useState } from 'react';

interface TypingTitleProps {
  text: string;
  typeSpeedMs?: number;
  deleteSpeedMs?: number;
  pauseMs?: number;
  className?: string;
}

export function TypingTitle({
  text,
  typeSpeedMs = 75,
  deleteSpeedMs = 45,
  pauseMs = 2000,
  className = '',
}: TypingTitleProps) {
  const [displayed, setDisplayed] = useState(text);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayed(text);
      return;
    }

    let timeoutId: number;
    let index = 0;
    let deleting = false;

    setDisplayed('');

    const tick = () => {
      if (!deleting) {
        index += 1;
        setDisplayed(text.slice(0, index));
        if (index >= text.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, pauseMs);
        } else {
          timeoutId = window.setTimeout(tick, typeSpeedMs);
        }
      } else {
        index -= 1;
        setDisplayed(text.slice(0, index));
        if (index <= 0) {
          deleting = false;
          timeoutId = window.setTimeout(tick, 300);
        } else {
          timeoutId = window.setTimeout(tick, deleteSpeedMs);
        }
      }
    };

    timeoutId = window.setTimeout(tick, typeSpeedMs);

    return () => window.clearTimeout(timeoutId);
  }, [text, typeSpeedMs, deleteSpeedMs, pauseMs]);

  return (
    <h1 className={className} aria-label={text}>
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="inline-block w-[3px] h-[0.85em] ml-1 align-middle bg-white/90 animate-pulse"
      />
    </h1>
  );
}
