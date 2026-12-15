'use client';

import React, { useEffect, useState } from 'react';

interface TypingTitleProps {
  text?: string;
  phrases?: string[];
  typeSpeedMs?: number;
  deleteSpeedMs?: number;
  pauseMs?: number;
  className?: string;
}

export function TypingTitle({
  text = '',
  phrases,
  typeSpeedMs = 65,
  deleteSpeedMs = 35,
  pauseMs = 2000,
  className = '',
}: TypingTitleProps) {
  const list = phrases && phrases.length > 0 ? phrases : [text];
  const serializedList = list.join('||');
  const [displayed, setDisplayed] = useState(list[0] ?? '');

  useEffect(() => {
    const items = serializedList.split('||');
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayed(items[0] ?? '');
      return;
    }

    let timeoutId: number;
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;

    setDisplayed('');

    const tick = () => {
      const current = items[phraseIdx] ?? '';
      if (!deleting) {
        charIdx += 1;
        setDisplayed(current.slice(0, charIdx));
        if (charIdx >= current.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, pauseMs);
        } else {
          timeoutId = window.setTimeout(tick, typeSpeedMs);
        }
      } else {
        charIdx -= 1;
        setDisplayed(current.slice(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % items.length;
          timeoutId = window.setTimeout(tick, 300);
        } else {
          timeoutId = window.setTimeout(tick, deleteSpeedMs);
        }
      }
    };

    timeoutId = window.setTimeout(tick, typeSpeedMs);

    return () => window.clearTimeout(timeoutId);
  }, [serializedList, typeSpeedMs, deleteSpeedMs, pauseMs]);

  return (
    <h1 className={className} aria-label={list[0] ?? ''}>
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="inline-block w-[3px] h-[0.85em] ml-1 align-middle bg-white/90 animate-pulse"
      />
    </h1>
  );
}
