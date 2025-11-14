
import React, { useEffect } from 'react';
import { ACCENT_COLOR } from '../constants';

interface SplashScreenProps {
  onAnimationEnd: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onAnimationEnd }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onAnimationEnd();
    }, 3000); // 3 seconds splash screen
    return () => clearTimeout(timer);
  }, [onAnimationEnd]);

  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-gray-900 text-white animate-fadeIn">
      <style>
        {`
          @keyframes draw {
            to {
              stroke-dashoffset: 0;
            }
          }
          .mycelium-path {
            stroke-dasharray: 1000;
            stroke-dashoffset: 1000;
            animation: draw 3s ease-out forwards;
          }
           @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}
      </style>
      <div className="relative w-64 h-64">
        <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full opacity-30">
            <path d="M100 20 C 80 40, 60 70, 70 100 S 90 160, 100 180" stroke={`url(#grad)`} strokeWidth="1" fill="none" className="mycelium-path" style={{ animationDelay: '0s' }}/>
            <path d="M100 20 C 120 40, 140 70, 130 100 S 110 160, 100 180" stroke={`url(#grad)`} strokeWidth="1" fill="none" className="mycelium-path" style={{ animationDelay: '0.2s' }}/>
            <path d="M70 100 C 40 100, 30 120, 50 140" stroke={`url(#grad)`} strokeWidth="1" fill="none" className="mycelium-path" style={{ animationDelay: '0.4s' }}/>
            <path d="M130 100 C 160 100, 170 120, 150 140" stroke={`url(#grad)`} strokeWidth="1" fill="none" className="mycelium-path" style={{ animationDelay: '0.6s' }}/>
            <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#9ca3af', stopOpacity: 0}} />
                    <stop offset="100%" style={{stopColor: '#06b6d4', stopOpacity: 1}} />
                </linearGradient>
            </defs>
        </svg>
        <div className="z-10 absolute inset-0 flex flex-col justify-center items-center">
            <h1 className={`font-orbitron text-5xl font-bold text-white drop-shadow-[0_0_10px_#fff]`}>
              Myco<span className={`text-${ACCENT_COLOR}-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]`}>Duels</span>
            </h1>
        </div>
      </div>
    </div>
  );
};
