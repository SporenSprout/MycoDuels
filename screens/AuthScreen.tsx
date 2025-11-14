
import React from 'react';
import { ACCENT_COLOR } from '../constants';

interface AuthScreenProps {
  onLogin: () => void;
}

const AuthButton: React.FC<{ children: React.ReactNode; className?: string; onClick: () => void }> = ({ children, className, onClick }) => (
  <button onClick={onClick} className={`w-full max-w-sm text-lg font-semibold py-4 px-6 rounded-xl border-2 transition-all duration-300 ${className}`}>
    {children}
  </button>
);

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-gray-900 p-8 text-white space-y-8 animate-fadeIn">
      <div className="text-center">
        <h1 className={`font-orbitron text-6xl font-bold text-white`}>
          Myco<span className={`text-${ACCENT_COLOR}-400`}>Duels</span>
        </h1>
        <p className="text-gray-400 mt-2">The ultimate fungal showdown.</p>
      </div>

      <div className="w-full flex flex-col items-center space-y-4 pt-16">
        <AuthButton onClick={onLogin} className={`bg-white text-gray-900 border-white hover:bg-opacity-90`}>
          Sign in with Google
        </AuthButton>
        <AuthButton onClick={onLogin} className={`bg-black text-white border-white hover:bg-gray-800`}>
          Sign in with Apple
        </AuthButton>
        <AuthButton onClick={onLogin} className={`bg-transparent text-white border-${ACCENT_COLOR}-400 hover:bg-${ACCENT_COLOR}-400 hover:text-gray-900`}>
          Sign in with Email
        </AuthButton>
      </div>
    </div>
  );
};
