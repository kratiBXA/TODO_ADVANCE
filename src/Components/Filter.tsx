import React from 'react';
import { useTodos } from '../Context/TodoContext';
import type { Filter as FilterType } from '../types/todo';

const Filter: React.FC = () => {
  const {
    state: { filter },
    dispatch,
  } = useTodos();

  const setFilter = (f: FilterType) => dispatch({ type: 'SET_FILTER', payload: f });

  return (
    <div className="filter-buttons">
      <button onClick={() => setFilter('all')} disabled={filter === 'all'}>
        All
      </button>
      <button onClick={() => setFilter('active')} disabled={filter === 'active'}>
        Active
      </button>
      <button onClick={() => setFilter('completed')} disabled={filter === 'completed'}>
        Completed
      </button>
    </div>
  );
};

export default Filter;
