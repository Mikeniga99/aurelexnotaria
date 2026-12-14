'use client';

import React, { useEffect } from 'react';

interface NotarialActLoaderProps {
  isOpen: boolean;
  title?: string;
  subtitle?: string;
  onFinished?: () => void;
  minDurationMs?: number;
}

export function NotarialActLoader({
  isOpen,
  onFinished,
  minDurationMs = 1800,
}: NotarialActLoaderProps) {
  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      if (onFinished) onFinished();
    }, minDurationMs);

    return () => clearTimeout(timer);
  }, [isOpen, minDurationMs, onFinished]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/35 backdrop-blur-md animate-fade-in select-none">
      <div className="relative w-80 sm:w-96 h-48 flex items-center justify-center">
        <svg
          viewBox="0 0 310 175"
          className="w-full h-full drop-shadow-[0_6px_18px_rgba(11,25,56,0.22)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Dégradé Or Métallique */}
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D6B55D" />
              <stop offset="35%" stopColor="#B08D55" />
              <stop offset="70%" stopColor="#8C6E3A" />
              <stop offset="100%" stopColor="#D6B55D" />
            </linearGradient>

            {/* Dégradé Bois Dur */}
            <linearGradient id="woodGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6E3B1B" />
              <stop offset="50%" stopColor="#4A2511" />
              <stop offset="100%" stopColor="#2A1308" />
            </linearGradient>

            {/* Onde de choc dorée */}
            <radialGradient id="shockwaveGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D6B55D" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#D6B55D" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#D6B55D" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* ──────────────────────────────────────────────────────────
              1. LA BALANCE DE JUSTICE
          ─────────────────────────────────────────────────────────── */}
          <g id="balance-group">
            <ellipse cx="105" cy="148" rx="34" ry="7" fill="url(#goldGradient)" />
            <path d="M 80 148 L 93 136 L 117 136 L 130 148 Z" fill="url(#goldGradient)" opacity="0.92" />
            <rect x="102.5" y="44" width="5" height="94" rx="2.5" fill="url(#goldGradient)" />
            <circle cx="105" cy="38" r="6" fill="url(#goldGradient)" />
            <path d="M 105 26 L 109 36 L 101 36 Z" fill="url(#goldGradient)" />

            <g className="anim-balance-beam">
              <circle cx="105" cy="44" r="3.5" fill="#FAF9F6" stroke="url(#goldGradient)" strokeWidth="1.5" />
              <path
                d="M 53 43 C 77 41, 133 41, 157 43 C 158 45, 133 47, 105 46 C 77 47, 52 45, 53 43 Z"
                fill="url(#goldGradient)"
              />
              <circle cx="53" cy="44" r="3" fill="url(#goldGradient)" />
              <circle cx="157" cy="44" r="3" fill="url(#goldGradient)" />

              <g className="anim-plate-left">
                <line x1="53" y1="46" x2="37" y2="94" stroke="url(#goldGradient)" strokeWidth="1.2" opacity="0.9" />
                <line x1="53" y1="46" x2="69" y2="94" stroke="url(#goldGradient)" strokeWidth="1.2" opacity="0.9" />
                <line x1="53" y1="46" x2="53" y2="94" stroke="url(#goldGradient)" strokeWidth="1" opacity="0.6" strokeDasharray="2 2" />
                <path d="M 33 94 C 35 108, 71 108, 73 94 Z" fill="url(#goldGradient)" />
                <ellipse cx="53" cy="94" rx="20" ry="3.5" fill="url(#goldGradient)" opacity="0.85" />
              </g>

              <g className="anim-plate-right">
                <line x1="157" y1="46" x2="141" y2="94" stroke="url(#goldGradient)" strokeWidth="1.2" opacity="0.9" />
                <line x1="157" y1="46" x2="173" y2="94" stroke="url(#goldGradient)" strokeWidth="1.2" opacity="0.9" />
                <line x1="157" y1="46" x2="157" y2="94" stroke="url(#goldGradient)" strokeWidth="1" opacity="0.6" strokeDasharray="2 2" />
                <path d="M 137 94 C 139 108, 175 108, 177 94 Z" fill="url(#goldGradient)" />
                <ellipse cx="157" cy="94" rx="20" ry="3.5" fill="url(#goldGradient)" opacity="0.85" />
              </g>
            </g>
          </g>

          {/* ──────────────────────────────────────────────────────────
              2. LE MAILLET NOTARIAL & LE BILLOT
          ─────────────────────────────────────────────────────────── */}
          <g id="gavel-group">
            {/* Billot de frappe (Sounding Block) */}
            <ellipse cx="215" cy="148" rx="30" ry="7.5" fill="url(#woodGradient)" stroke="url(#goldGradient)" strokeWidth="1.2" />
            <path d="M 189 148 L 194 139 L 236 139 L 241 148 Z" fill="url(#woodGradient)" />
            <ellipse cx="215" cy="139" rx="21" ry="4.5" fill="#1E0E07" stroke="url(#goldGradient)" strokeWidth="1.2" />

            {/* Onde de choc dorée au moment de l'impact */}
            <ellipse cx="215" cy="139" rx="26" ry="8" fill="url(#shockwaveGlow)" className="anim-shockwave pointer-events-none" />

            {/* Maillet rigide et solidaire (pivot à droite au manche: 278, 128) */}
            <g className="anim-gavel">
              {/* Manche droit rigide relié directement au centre de la tête */}
              <g transform="rotate(8 215 123)">
                <rect
                  x="215"
                  y="119.5"
                  width="64"
                  height="6"
                  rx="2.5"
                  fill="url(#woodGradient)"
                  stroke="url(#goldGradient)"
                  strokeWidth="0.8"
                />
                {/* Collet / virole d'assemblage en laiton */}
                <rect x="215" y="118.5" width="7" height="8" rx="1" fill="url(#goldGradient)" />
                {/* Pommeau du manche */}
                <circle cx="279" cy="122.5" r="4.5" fill="url(#goldGradient)" />

                {/* Tête du maillet (solidaire du manche, verticale à la frappe) */}
                <g transform="translate(215, 122.5)">
                  {/* Corps cylindrique épais en bois dur */}
                  <rect
                    x="-11"
                    y="-19"
                    width="22"
                    height="38"
                    rx="3"
                    fill="url(#woodGradient)"
                    stroke="url(#goldGradient)"
                    strokeWidth="1.2"
                  />
                  {/* Bague centrale en laiton */}
                  <rect x="-11" y="-3.5" width="22" height="7" fill="url(#goldGradient)" />
                  {/* Embouts de frappe supérieur et inférieur en laiton */}
                  <rect x="-12.5" y="-21" width="25" height="4" rx="1.5" fill="url(#goldGradient)" />
                  <rect x="-12.5" y="17" width="25" height="4" rx="1.5" fill="url(#goldGradient)" />
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
