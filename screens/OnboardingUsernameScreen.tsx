
import React, { useState, useEffect } from 'react';
import { ACCENT_COLOR } from '../constants';

interface OnboardingUsernameScreenProps {
  onUsernameSet: () => void;
}

export const OnboardingUsernameScreen: React.FC<OnboardingUsernameScreenProps> = ({ onUsernameSet }) => {
  const [username, setUsername] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [isTaken, setIsTaken] = useState(false);
  
  useEffect(() => {
    if (username.length > 2) {
      setIsValidating(true);
      const debounce = setTimeout(() => {
        // Simulate API call to check username
        setIsTaken(username.toLowerCase() === 'taken');
        setIsValidating(false);
      }, 500);
      return () => clearTimeout(debounce);
    } else {
      setIsTaken(false);
    }
  }, [username]);
  
  const canContinue = username.length > 2 && !isTaken && !isValidating;

  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-gray-900 p-8 text-white animate-fadeIn">
      <div className="w-full max-w-sm text-center">
        <h1 className="font-orbitron text-4xl font-bold text-white mb-4">Choose Your Username</h1>
        <p className="text-gray-400 mb-12">This is how you'll be known in the MycoVerse.</p>
        
        <div className="relative">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g., FungiFanatic"
            className={`w-full bg-gray-800 border-2 rounded-xl py-4 px-5 text-xl text-white placeholder-gray-500 focus:outline-none transition-all duration-300 ${
              isTaken ? 'border-red-500' : `focus:border-${ACCENT_COLOR}-400 focus:ring-2 focus:ring-${ACCENT_COLOR}-400/50`
            }`}
          />
        </div>
        
        <div className="h-6 mt-2 text-sm text-left">
          {isValidating && <p className="text-gray-400">Checking...</p>}
          {isTaken && <p className="text-red-500">Sorry, that username is taken!</p>}
          {!isValidating && !isTaken && username.length > 2 && <p className="text-green-500">Username available!</p>}
        </div>

        <button 
          onClick={onUsernameSet}
          disabled={!canContinue}
          className={`w-full mt-8 py-4 text-xl font-bold rounded-xl transition-all duration-300 ${
            canContinue ? `bg-${ACCENT_COLOR}-500 text-gray-900 hover:bg-${ACCENT_COLOR}-400` : 'bg-gray-700 text-gray-500 cursor-not-allowed'
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
};
