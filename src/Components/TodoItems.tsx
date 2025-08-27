import React from 'react';
import type { Todo } from '../types/todo';
import { useTodos } from '../Context/TodoContext';

const TodoItem: React.FC<{ todo: Todo }> = ({ todo }) => {
  const { dispatch } = useTodos();

  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
      />
      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        {todo.text}
      </span>
      <button onClick={() => dispatch({ type: 'REMOVE_TODO', payload: todo.id })}>
        Delete
      </button>
    </li>
  );
};

export default TodoItem;
