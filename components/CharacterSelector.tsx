
import React from 'react';
import type { Character } from '../types';

interface CharacterSelectorProps {
  characters: Character[];
  onSelect: (character: Character) => void;
}

const CharacterSelector: React.FC<CharacterSelectorProps> = ({ characters, onSelect }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
      {characters.map((character) => (
        <button
          key={character.id}
          onClick={() => onSelect(character)}
          className="group flex flex-col items-center p-4 bg-gray-800/50 border-2 border-purple-800 rounded-lg hover:border-orange-500 hover:bg-purple-800/40 transition-all duration-200 transform hover:-translate-y-1"
        >
          <span className="text-4xl sm:text-5xl group-hover:scale-110 transition-transform">{character.emoji}</span>
          <span className="mt-2 font-semibold text-gray-200 text-center">{character.name}</span>
        </button>
      ))}
    </div>
  );
};

export default CharacterSelector;
