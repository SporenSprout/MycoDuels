
import React, { useState, useEffect } from 'react';
import { MOCK_USER, ACCENT_COLOR } from '../constants';
import { User } from '../types';

interface GameSummaryScreenProps {
  result: 'VICTORY' | 'DEFEAT';
  onRematch: () => void;
  onReturnHome: () => void;
}

export const GameSummaryScreen: React.FC<GameSummaryScreenProps> = ({ result, onRematch, onReturnHome }) => {
  const xpChange = result === 'VICTORY' ? 50 : -15;
  const startXp = MOCK_USER.xp;
  const endXp = startXp + xpChange;
  const [currentXp, setCurrentXp] = useState(startXp);

  useEffect(() => {
    const timer = setTimeout(() => {
        setCurrentXp(endXp);
    }, 500);
    return () => clearTimeout(timer);
  }, [endXp]);
  
  const xpPercentage = (currentXp / 5000) * 100;

  return (
    <div className={`w-full h-full flex flex-col justify-center items-center text-center p-8 text-white animate-fadeIn ${
        result === 'VICTORY' ? 'bg-gradient-to-b from-cyan-900/80 to-gray-900' : 'bg-gradient-to-b from-red-900/80 to-gray-900'
    }`}>
      <h1 className={`font-orbitron text-8xl font-black drop-shadow-lg ${result === 'VICTORY' ? `text-${ACCENT_COLOR}-400` : 'text-red-500'}`}>
        {result}
      </h1>
      <p className="text-xl mt-2 text-gray-300">Final Score: 3 - 2</p>
      
      {/* XP Bar */}
      <div className="w-full max-w-sm my-12">
        <div className="flex justify-between font-semibold mb-2">
            <span>XP Gained</span>
            <span className={xpChange > 0 ? 'text-green-400' : 'text-red-400'}>
                {xpChange > 0 ? `+${xpChange}` : xpChange}
            </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-4 border-2 border-gray-600">
            <div 
                className={`h-full rounded-full transition-all duration-1000 ease-out ${result === 'VICTORY' ? `bg-${ACCENT_COLOR}-400` : 'bg-red-500'}`} 
                style={{ width: `${xpPercentage}%` }}>
            </div>
        </div>
      </div>
      
      {/* Notifications */}
      <div className="space-y-3 mb-12">
          <div className="bg-gray-800/50 border border-gray-700 p-3 rounded-lg animate-fadeIn" style={{animationDelay: '1s'}}>
              <p>+ New Mycodex Entry: <span className="font-bold">Fly Agaric</span></p>
          </div>
          {result === 'VICTORY' && (
              <div className="bg-yellow-500/20 border border-yellow-400 p-3 rounded-lg animate-fadeIn" style={{animationDelay: '1.5s'}}>
                  <p className="font-bold text-yellow-300">🎉 RANK UP: Expert!</p>
              </div>
          )}
      </div>

      {/* Actions */}
      <div className="w-full max-w-sm space-y-4">
        <button 
            onClick={onRematch}
            className={`w-full py-4 text-xl font-bold rounded-xl transition-all duration-300 bg-gray-700 text-white hover:bg-gray-600`}
        >
            Rematch
        </button>
        <button 
            onClick={onReturnHome}
            className={`w-full py-4 text-xl font-bold rounded-xl transition-all duration-300 bg-${ACCENT_COLOR}-500 text-gray-900 hover:bg-${ACCENT_COLOR}-400`}
        >
            Return to Home
        </button>
      </div>
    </div>
  );
};
