
import React from 'react';
import { AppScreen } from '../types';
import { HomeIcon, MycodexIcon, LeaderboardIcon, FriendsIcon, ProfileIcon } from './icons';
import { ACCENT_COLOR } from '../constants';

interface BottomNavBarProps {
  activeScreen: AppScreen;
  setScreen: (screen: AppScreen) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeScreen, setScreen }) => {
  const navItems = [
    { screen: AppScreen.HOME, icon: HomeIcon, label: 'Home' },
    { screen: AppScreen.MYCODEX, icon: MycodexIcon, label: 'Mycodex' },
    { screen: AppScreen.LEADERBOARD, icon: LeaderboardIcon, label: 'Leaders' },
    { screen: AppScreen.FRIENDS, icon: FriendsIcon, label: 'Friends' },
    { screen: AppScreen.PROFILE, icon: ProfileIcon, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-gray-900/80 backdrop-blur-lg border-t border-gray-700/50 z-50">
      <div className="flex justify-around items-center h-full max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = activeScreen === item.screen;
          return (
            <button
              key={item.label}
              onClick={() => setScreen(item.screen)}
              className={`flex flex-col items-center justify-center space-y-1 transition-all duration-300 ${
                isActive ? `text-${ACCENT_COLOR}-400` : 'text-gray-400 hover:text-white'
              }`}
            >
              <item.icon className={`w-7 h-7 ${isActive ? `drop-shadow-[0_0_8px_rgba(var(--tw-shadow-color),0.8)] shadow-${ACCENT_COLOR}-400` : ''}`} />
              <span className={`text-xs font-medium ${isActive ? 'opacity-100' : 'opacity-0'}`}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
