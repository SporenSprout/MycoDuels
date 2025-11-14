
import React, { useState } from 'react';
import { MOCK_AVATARS, ACCENT_COLOR } from '../constants';

interface OnboardingAvatarScreenProps {
  onAvatarSet: () => void;
}

export const OnboardingAvatarScreen: React.FC<OnboardingAvatarScreenProps> = ({ onAvatarSet }) => {
  const [selectedAvatar, setSelectedAvatar] = useState(MOCK_AVATARS[0]);

  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-gray-900 p-8 text-white animate-fadeIn">
      <div className="w-full max-w-sm text-center">
        <h1 className="font-orbitron text-4xl font-bold text-white mb-4">Select Your Avatar</h1>
        <p className="text-gray-400 mb-8">Or upload your own masterpiece.</p>

        <div className="mb-8">
            <div className={`w-32 h-32 mx-auto rounded-full bg-gray-800 border-4 border-${ACCENT_COLOR}-400 p-1 shadow-lg`}>
                <img src={`https://picsum.photos/seed/${selectedAvatar}/128`} alt="Selected Avatar" className="w-full h-full rounded-full object-cover" />
            </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {MOCK_AVATARS.map((avatar) => (
            <button key={avatar} onClick={() => setSelectedAvatar(avatar)} className={`rounded-full transition-all duration-200 ${selectedAvatar === avatar ? `ring-4 ring-${ACCENT_COLOR}-400` : 'ring-2 ring-transparent'}`}>
              <img src={`https://picsum.photos/seed/${avatar}/128`} alt="Avatar option" className="w-full h-full rounded-full object-cover" />
            </button>
          ))}
        </div>

        <button className="w-full mb-4 py-3 text-lg font-semibold bg-gray-700 rounded-xl hover:bg-gray-600 transition-colors">
            Upload Photo
        </button>
        <button 
          onClick={onAvatarSet}
          className={`w-full py-4 text-xl font-bold rounded-xl bg-${ACCENT_COLOR}-500 text-gray-900 hover:bg-${ACCENT_COLOR}-400 transition-colors`}
        >
          Finish Setup
        </button>
      </div>
    </div>
  );
};
