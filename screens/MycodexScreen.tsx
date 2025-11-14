
import React from 'react';
import { MOCK_MUSHROOMS } from '../constants';
import { Mushroom } from '../types';

interface MycodexScreenProps {
  onSelectMushroom: (mushroom: Mushroom) => void;
  onReviewMistakes: () => void;
}

export const MycodexScreen: React.FC<MycodexScreenProps> = ({ onSelectMushroom, onReviewMistakes }) => {
  return (
    <div className="w-full h-full p-6 text-white bg-gray-900 overflow-y-auto pt-16 pb-24">
      <header className="text-center mb-6">
        <h1 className="font-orbitron text-4xl font-bold">Mycodex</h1>
        <p className="text-gray-400">Your personal mushroom encyclopedia.</p>
      </header>

      <button
        onClick={onReviewMistakes}
        className="w-full mb-6 py-3 px-4 bg-cyan-600/50 border border-cyan-500 rounded-lg text-lg font-semibold hover:bg-cyan-500/70 transition-colors"
      >
        Review Mistakes
      </button>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {MOCK_MUSHROOMS.map((mushroom) => (
          <div
            key={mushroom.id}
            onClick={() => onSelectMushroom(mushroom)}
            className="aspect-square rounded-xl overflow-hidden relative group cursor-pointer"
          >
            <img
              src={`https://picsum.photos/seed/${mushroom.images[0]}/400`}
              alt={mushroom.commonName}
              className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-110 ${
                mushroom.discovered ? 'grayscale-0' : 'grayscale'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-3">
              {mushroom.discovered ? (
                <>
                  <h3 className="font-bold text-white text-base leading-tight">{mushroom.commonName}</h3>
                  <p className="text-xs text-gray-300 italic">{mushroom.scientificName}</p>
                </>
              ) : (
                <p className="font-orbitron text-white text-2xl font-bold">???</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// A placeholder for the detail view. In a real app this would be a separate component.
export const MycodexDetail: React.FC<{ mushroom: Mushroom, onBack: () => void }> = ({ mushroom, onBack }) => {
    const EdibilityChip: React.FC<{ edibility: Mushroom['edibility'] }> = ({ edibility }) => {
        const colors = {
            Choice: 'bg-green-500/20 text-green-300 border-green-500',
            Edible: 'bg-blue-500/20 text-blue-300 border-blue-500',
            Inedible: 'bg-yellow-500/20 text-yellow-300 border-yellow-500',
            Poisonous: 'bg-red-500/20 text-red-300 border-red-500'
        };
        return <span className={`px-3 py-1 text-sm font-semibold rounded-full border ${colors[edibility]}`}>{edibility}</span>
    }
    
    return (
        <div className="absolute inset-0 bg-gray-900 z-50 animate-fadeIn p-6 text-white overflow-y-auto pt-16 pb-24">
             <button onClick={onBack} className="absolute top-6 left-6 text-gray-300 hover:text-white">&larr; Back</button>
             <div className="w-full h-64 rounded-xl overflow-hidden mb-6">
                <img src={`https://picsum.photos/seed/${mushroom.images[0]}/800/400`} alt={mushroom.commonName} className="w-full h-full object-cover"/>
             </div>
             <div className="flex justify-between items-start mb-4">
                <div>
                    <h1 className="font-orbitron text-3xl font-bold">{mushroom.commonName}</h1>
                    <p className="text-gray-400 italic">{mushroom.scientificName}</p>
                </div>
                <EdibilityChip edibility={mushroom.edibility} />
             </div>
             <div className="space-y-4">
                 <div>
                    <h2 className="font-bold text-lg text-cyan-400 mb-1">Key Identifiers</h2>
                    <ul className="list-disc list-inside text-gray-300 space-y-1">
                        {mushroom.keyIdentifiers.map(id => <li key={id}>{id}</li>)}
                    </ul>
                 </div>
                 <div>
                    <h2 className="font-bold text-lg text-cyan-400 mb-1">Habitat</h2>
                    <p className="text-gray-300">{mushroom.habitat}</p>
                 </div>
             </div>
        </div>
    )
}
