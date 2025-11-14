
import React from 'react';
import { MOCK_USER, MOCK_LEADERBOARD, ACCENT_COLOR } from '../constants';
import { RankIcon } from '../components/icons';
import { User } from '../types';

interface HomeScreenProps {
  user: User;
  onFindDuel: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ user, onFindDuel }) => {
  const weeklyTop = MOCK_LEADERBOARD.slice(0, 3);

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 text-white bg-gray-900 overflow-y-auto pt-16 pb-24">
      {/* Header */}
      <header className="flex items-center space-x-4">
        <div className="w-16 h-16 rounded-full border-2 border-gray-700 p-1">
          <img src={`https://picsum.photos/seed/${user.avatarUrl}/128`} alt="User Avatar" className="w-full h-full rounded-full object-cover" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">{user.username}</h1>
          <p className="flex items-center space-x-2 text-gray-400">
            <RankIcon rank={user.rank} className="text-lg" />
            <span>Rank: {user.rank}</span>
          </p>
        </div>
      </header>

      {/* Main Action */}
      <main className="flex flex-col items-center justify-center my-8">
        <button
            onClick={onFindDuel}
            className={`
                relative w-64 h-64 rounded-full flex items-center justify-center 
                font-orbitron text-4xl font-bold text-white
                bg-${ACCENT_COLOR}-500/20 border-2 border-${ACCENT_COLOR}-500
                transition-all duration-300 ease-in-out
                hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]
                active:scale-100
            `}
        >
            <div className={`absolute inset-0 bg-${ACCENT_COLOR}-400 rounded-full opacity-20 animate-ping`}></div>
            FIND DUEL
        </button>
        <button className="mt-6 text-lg font-semibold text-gray-300 hover:text-white transition-colors">
            Challenge a Friend
        </button>
      </main>

      {/* Weekly Leaderboard Snippet */}
      <footer className="w-full">
        <h2 className="font-orbitron text-xl font-bold mb-4 text-center">Weekly Top 3</h2>
        <div className="space-y-3">
          {weeklyTop.map((entry) => (
            <div key={entry.rank} className="flex items-center p-3 rounded-lg bg-gray-800/50 backdrop-blur-sm border border-gray-700/50">
                <span className="font-orbitron text-2xl font-bold w-8">{entry.rank}</span>
                <img src={`https://picsum.photos/seed/${entry.user.avatarUrl}/64`} className="w-10 h-10 rounded-full object-cover mx-4" alt={entry.user.username} />
                <div className="flex-grow">
                    <p className="font-bold">{entry.user.username}</p>
                    <p className="text-sm text-gray-400">{entry.user.xp.toLocaleString()} XP</p>
                </div>
                <RankIcon rank={entry.user.rank} className="text-2xl" />
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
};
