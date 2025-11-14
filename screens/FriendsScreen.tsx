
import React, { useState } from 'react';
import { MOCK_FRIENDS, ACCENT_COLOR } from '../constants';
import { User } from '../types';

export const FriendsScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'friends' | 'requests'>('friends');
  const [challengeSent, setChallengeSent] = useState<string | null>(null);

  const handleChallenge = (friend: User) => {
    setChallengeSent(friend.id);
    setTimeout(() => setChallengeSent(null), 2000); // Reset after 2s
  }

  return (
    <div className="w-full h-full p-6 text-white bg-gray-900 overflow-y-auto pt-16 pb-24">
      <header className="text-center mb-6">
        <h1 className="font-orbitron text-4xl font-bold">Friends</h1>
        <p className="text-gray-400">Challenge your allies and rivals.</p>
      </header>

      {/* Tabs */}
      <div className="flex justify-center bg-gray-800/80 p-1 rounded-lg mb-6">
        <button
          onClick={() => setActiveTab('friends')}
          className={`w-1/2 py-2 rounded-md font-semibold transition-colors ${
            activeTab === 'friends' ? `bg-${ACCENT_COLOR}-500 text-gray-900` : 'text-gray-300'
          }`}
        >
          Friends ({MOCK_FRIENDS.length})
        </button>
        <button
          onClick={() => setActiveTab('requests')}
          className={`w-1/2 py-2 rounded-md font-semibold transition-colors ${
            activeTab === 'requests' ? `bg-${ACCENT_COLOR}-500 text-gray-900` : 'text-gray-300'
          }`}
        >
          Requests (2)
        </button>
      </div>

      {/* List */}
      <div className="space-y-3">
        {activeTab === 'friends' && MOCK_FRIENDS.map((friend) => (
          <div key={friend.id} className="flex items-center p-3 rounded-lg bg-gray-800/50 border border-gray-700/50">
            <div className="relative">
              <img src={`https://picsum.photos/seed/${friend.avatarUrl}/64`} className="w-12 h-12 rounded-full object-cover" alt={friend.username} />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-800"></div>
            </div>
            <div className="flex-grow mx-4">
              <p className="font-bold text-lg">{friend.username}</p>
              <p className="text-sm text-gray-400">Rank: {friend.rank}</p>
            </div>
            <button 
              onClick={() => handleChallenge(friend)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-sm ${
                challengeSent === friend.id
                  ? 'bg-green-500 text-white'
                  : `bg-${ACCENT_COLOR}-500 text-gray-900 hover:bg-${ACCENT_COLOR}-400`
              }`}
            >
              {challengeSent === friend.id ? 'Sent!' : 'Challenge'}
            </button>
          </div>
        ))}
        {activeTab === 'requests' && <p className="text-center text-gray-500 pt-8">No new friend requests.</p>}
      </div>
    </div>
  );
};
