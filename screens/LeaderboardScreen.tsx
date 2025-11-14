
import React, { useState } from 'react';
import { MOCK_LEADERBOARD, MOCK_USER, ACCENT_COLOR } from '../constants';
import { RankIcon } from '../components/icons';
import { LeaderboardEntry } from '../types';

export const LeaderboardScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'weekly' | 'all-time'>('weekly');

  return (
    <div className="w-full h-full p-6 text-white bg-gray-900 overflow-y-auto pt-16 pb-24">
      <header className="text-center mb-6">
        <h1 className="font-orbitron text-4xl font-bold">Leaderboard</h1>
        <p className="text-gray-400">See who's dominating the forest.</p>
      </header>

      {/* Tabs */}
      <div className="flex justify-center bg-gray-800/80 p-1 rounded-lg mb-6">
        <button
          onClick={() => setActiveTab('weekly')}
          className={`w-1/2 py-2 rounded-md font-semibold transition-colors ${
            activeTab === 'weekly' ? `bg-${ACCENT_COLOR}-500 text-gray-900` : 'text-gray-300'
          }`}
        >
          Weekly Top 50
        </button>
        <button
          onClick={() => setActiveTab('all-time')}
          className={`w-1/2 py-2 rounded-md font-semibold transition-colors ${
            activeTab === 'all-time' ? `bg-${ACCENT_COLOR}-500 text-gray-900` : 'text-gray-300'
          }`}
        >
          All-Time Top 100
        </button>
      </div>

      {/* List */}
      <div className="space-y-2">
        {MOCK_LEADERBOARD.map((entry: LeaderboardEntry) => {
          const isCurrentUser = entry.user.id === MOCK_USER.id;
          return (
            <div
              key={entry.rank}
              className={`flex items-center p-3 rounded-lg transition-all duration-300 ${
                isCurrentUser
                  ? `bg-${ACCENT_COLOR}-500/20 border-2 border-${ACCENT_COLOR}-500`
                  : 'bg-gray-800/50 border border-gray-700/50'
              }`}
            >
              <span className={`font-orbitron text-2xl font-bold w-10 text-center ${isCurrentUser ? `text-${ACCENT_COLOR}-400` : 'text-gray-400'}`}>
                {entry.rank}
              </span>
              <img
                src={`https://picsum.photos/seed/${entry.user.avatarUrl}/64`}
                className="w-12 h-12 rounded-full object-cover mx-3 border-2 border-gray-600"
                alt={entry.user.username}
              />
              <div className="flex-grow">
                <p className="font-bold text-lg">{entry.user.username}</p>
                <p className="text-sm text-gray-300">{entry.user.xp.toLocaleString()} XP</p>
              </div>
              <RankIcon rank={entry.user.rank} className="text-3xl" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
