
import React from 'react';
import { MOCK_USER, MOCK_GAME_HISTORY } from '../constants';
import { RankIcon } from '../components/icons';
import { User } from '../types';

interface ProfileScreenProps {
  user: User;
}

const StatCard: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
    <div className="bg-gray-800/50 p-4 rounded-lg text-center">
        <p className="text-2xl font-orbitron font-bold">{value}</p>
        <p className="text-sm text-gray-400">{label}</p>
    </div>
);

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ user }) => {
  return (
    <div className="w-full h-full text-white bg-gray-900 overflow-y-auto pt-16 pb-24">
      {/* Profile Header */}
      <div className="flex flex-col items-center p-6 space-y-4">
        <div className="relative w-28 h-28">
            <img src={`https://picsum.photos/seed/${user.avatarUrl}/200`} alt="User Avatar" className="w-full h-full rounded-full object-cover border-4 border-cyan-400"/>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-cyan-400 text-gray-900 px-3 py-1 rounded-full text-sm font-bold flex items-center space-x-1">
                <RankIcon rank={user.rank} />
                <span>{user.rank}</span>
            </div>
        </div>
        <h1 className="text-3xl font-bold">{user.username}</h1>
        <div className="w-full pt-2">
            <p className="text-sm text-gray-400 text-center mb-1">{user.xp} / 5000 XP</p>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div className="bg-cyan-400 h-2.5 rounded-full" style={{ width: `${(user.xp / 5000) * 100}%` }}></div>
            </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 px-6">
        <StatCard label="W/L Ratio" value={`${(user.wins / (user.wins + user.losses)).toFixed(2)}`} />
        <StatCard label="Duels Played" value={user.wins + user.losses} />
        <StatCard label="Total Wins" value={user.wins} />
        <StatCard label="Mycodex" value={`${user.mycodexCompletion}%`} />
      </div>

      {/* Match History */}
      <div className="px-6 mt-8">
        <h2 className="font-orbitron text-xl font-bold mb-4">Match History</h2>
        <div className="space-y-3">
            {MOCK_GAME_HISTORY.map((match, index) => (
                <div key={index} className="flex items-center p-3 rounded-lg bg-gray-800/50 border border-gray-700/50">
                    <span className={`font-bold text-lg ${match.result === 'VICTORY' ? 'text-green-400' : 'text-red-400'}`}>{match.result}</span>
                    <div className="flex-grow text-center">
                        vs <span className="font-semibold">{match.opponent.username}</span>
                    </div>
                    <span className={`font-semibold ${match.xpChange > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {match.xpChange > 0 ? `+${match.xpChange}` : match.xpChange} XP
                    </span>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
