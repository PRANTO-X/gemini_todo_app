import React from 'react';
import type { FilterType } from '../types';

interface TodoFilterProps {
  activeCount: number;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
  hasCompleted: boolean;
}

export const TodoFilter: React.FC<TodoFilterProps> = ({
  activeCount,
  filter,
  onFilterChange,
  onClearCompleted,
  hasCompleted,
}) => {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-100 rounded-b-xl text-sm text-gray-500">
      <span>{activeCount} items left</span>
      <div className="flex items-center space-x-2">
        {(['all', 'active', 'completed'] as FilterType[]).map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={`px-3 py-1 rounded-md capitalize transition-all duration-200 ${
              filter === f
                ? 'bg-white text-purple-600 shadow-sm ring-1 ring-gray-200'
                : 'hover:text-gray-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <button
        onClick={onClearCompleted}
        className={`hover:text-purple-600 transition-colors duration-200 ${
          hasCompleted ? 'visible' : 'invisible'
        }`}
      >
        Clear completed
      </button>
    </div>
  );
};
