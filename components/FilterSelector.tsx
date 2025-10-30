import React from 'react';
import type { Filter } from '../types';

interface FilterSelectorProps {
  filters: Filter[];
  onSelect: (filter: Filter) => void;
}

const FilterSelector: React.FC<FilterSelectorProps> = ({ filters, onSelect }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full">
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => onSelect(filter)}
          className="group flex flex-col items-center p-4 bg-gray-800/50 border-2 border-purple-800 rounded-lg hover:border-orange-500 hover:bg-purple-800/40 transition-all duration-200 transform hover:-translate-y-1"
        >
          <span className="text-4xl sm:text-5xl group-hover:scale-110 transition-transform">{filter.emoji}</span>
          <span className="mt-2 font-semibold text-gray-200 text-center">{filter.name}</span>
        </button>
      ))}
    </div>
  );
};

export default FilterSelector;
