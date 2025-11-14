
import React, { useEffect } from 'react';
import { MOCK_USER, ACCENT_COLOR } from '../constants';
import { User } from '../types';

interface MatchmakingScreenProps {
  user: User;
  onMatchFound: () => void;
}

export const MatchmakingScreen: React.FC<MatchmakingScreenProps> = ({ user, onMatchFound }) => {
  useEffect(() => {
    const timer = setTimeout(onMatchFound, 4000); // Simulate 4s matchmaking
    return () => clearTimeout(timer);
  }, [onMatchFound]);

  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-gray-900 text-white animate-fadeIn space-y-8">
       <style>
        {`
          @keyframes pulse-grow {
            0%, 100% { transform: scale(1); opacity: 0.5; }
            50% { transform: scale(1.1); opacity: 1; }
          }
          .pulse-ring {
            animation: pulse-grow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }
        `}
      </style>
      <div className="relative flex flex-col items-center">
        <div className={`absolute -inset-8 border-2 border-${ACCENT_COLOR}-500/50 rounded-full pulse-ring`}></div>
        <div className={`absolute -inset-16 border-2 border-${ACCENT_COLOR}-500/30 rounded-full pulse-ring animation-delay-500`}></div>
        <img src={`https://picsum.photos/seed/${user.avatarUrl}/200`} alt="User Avatar" className="w-32 h-32 rounded-full object-cover border-4 border-gray-700" />
        <p className="mt-4 font-bold text-lg">{user.username}</p>
      </div>

      <div className="text-center">
        <h1 className="font-orbitron text-3xl font-bold animate-pulse">Finding Opponent...</h1>
        <p className="text-gray-400 mt-2">Rank: {user.rank}</p>
      </div>
    </div>
  );
};
