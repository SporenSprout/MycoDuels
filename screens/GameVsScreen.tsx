
import React, { useEffect } from 'react';
import { MOCK_USER, MOCK_OPPONENT, ACCENT_COLOR } from '../constants';
import { User } from '../types';

interface GameVsScreenProps {
  onGameStart: () => void;
}

const PlayerCard: React.FC<{ user: User, align: 'left' | 'right' }> = ({ user, align }) => (
    <div className={`flex flex-col items-center space-y-4 ${align === 'left' ? 'animate-slideInLeft' : 'animate-slideInRight'}`}>
        <img src={`https://picsum.photos/seed/${user.avatarUrl}/200`} alt={user.username} className="w-32 h-32 rounded-full object-cover border-4 border-gray-600"/>
        <div className="text-center">
            <h2 className="text-2xl font-bold">{user.username}</h2>
            <p className="text-gray-400">Rank: {user.rank}</p>
            <p className="text-gray-400">{user.wins}W / {user.losses}L</p>
        </div>
    </div>
);

export const GameVsScreen: React.FC<GameVsScreenProps> = ({ onGameStart }) => {
  useEffect(() => {
    const timer = setTimeout(onGameStart, 3000); // Show VS screen for 3s
    return () => clearTimeout(timer);
  }, [onGameStart]);

  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-gray-900 text-white p-8">
        <style>{`
            @keyframes slideInLeft { from { transform: translateX(-100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
            @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
            @keyframes vs-pop { 0% { transform: scale(0); } 80% { transform: scale(1.2); } 100% { transform: scale(1); } }
            .animate-vs-pop { animation: vs-pop 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; animation-delay: 0.5s; transform: scale(0); }
        `}</style>
      <div className="flex w-full justify-between items-center">
        <PlayerCard user={MOCK_USER} align="left" />
        <h1 className={`font-orbitron text-7xl font-black text-${ACCENT_COLOR}-400 animate-vs-pop`}>VS</h1>
        <PlayerCard user={MOCK_OPPONENT} align="right" />
      </div>
    </div>
  );
};
