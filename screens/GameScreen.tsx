
import React, { useState, useEffect } from 'react';
import { MOCK_MUSHROOMS, ACCENT_COLOR } from '../constants';
import { Mushroom } from '../types';

interface GameScreenProps {
  onRoundEnd: (result: 'correct' | 'incorrect' | 'timeout') => void;
}

const RadialTimer: React.FC<{ duration: number; onTimeout: () => void }> = ({ duration, onTimeout }) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  
  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeout();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 0.1);
    }, 100);
    return () => clearInterval(timer);
  }, [timeLeft, onTimeout]);

  const offset = circumference - (timeLeft / duration) * circumference;

  return (
    <div className="relative w-32 h-32">
      <svg className="w-full h-full -rotate-90">
        <circle
          className="text-gray-700"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          r={radius}
          cx="64"
          cy="64"
        />
        <circle
          className={`text-${ACCENT_COLOR}-400`}
          stroke="currentColor"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx="64"
          cy="64"
          style={{ transition: 'stroke-dashoffset 0.1s linear' }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-orbitron text-4xl font-bold">
        {Math.ceil(timeLeft)}
      </span>
    </div>
  );
};

export const GameScreen: React.FC<GameScreenProps> = ({ onRoundEnd }) => {
  const [question, setQuestion] = useState<Mushroom>(MOCK_MUSHROOMS[0]);
  const [options, setOptions] = useState<string[]>([]);
  const [answered, setAnswered] = useState<string | null>(null);

  useEffect(() => {
    const correctOption = question.commonName;
    const wrongOptions = MOCK_MUSHROOMS
      .filter(m => m.id !== question.id)
      .map(m => m.commonName)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    setOptions([correctOption, ...wrongOptions].sort(() => 0.5 - Math.random()));
  }, [question]);

  const handleAnswer = (option: string) => {
    setAnswered(option);
    const isCorrect = option === question.commonName;
    setTimeout(() => onRoundEnd(isCorrect ? 'correct' : 'incorrect'), 1500);
  };

  const getButtonClass = (option: string) => {
    if (!answered) {
      return `bg-gray-800/70 border-gray-700 hover:bg-gray-700/90`;
    }
    if (option === question.commonName) {
      return `bg-green-500/80 border-green-400`;
    }
    if (option === answered && option !== question.commonName) {
      return `bg-red-500/80 border-red-400`;
    }
    return 'bg-gray-800/50 border-gray-700 opacity-50';
  };

  return (
    <div className="w-full h-full flex flex-col bg-gray-900 text-white overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center p-4 pt-8 text-lg font-semibold">
        <div>Player 1: <span className="text-cyan-400 font-bold">1</span></div>
        <div>Round <span className="font-bold">3/5</span></div>
        <div>Player 2: <span className="text-cyan-400 font-bold">1</span></div>
      </div>
      
      {/* Image */}
      <div className="relative flex-grow min-h-0">
        <img src={`https://picsum.photos/seed/${question.images[0]}/800`} alt="Mushroom to identify" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
      </div>

      {/* Timer & Answers */}
      <div className="flex flex-col items-center p-6 space-y-6">
        {!answered && <RadialTimer duration={10} onTimeout={() => onRoundEnd('timeout')} />}
        {answered && <div className="h-32 flex items-center justify-center"><p className="font-orbitron text-2xl animate-pulse">Waiting for opponent...</p></div>}
        <div className="w-full grid grid-cols-2 gap-3">
          {options.map(option => (
            <button
              key={option}
              disabled={!!answered}
              onClick={() => handleAnswer(option)}
              className={`py-5 px-2 rounded-lg border-2 text-center font-bold text-base transition-all duration-300 ${getButtonClass(option)}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
