import React from 'react';
import { useTodos } from '../Context/TodoContext';
import TodoItem from './TodoItems';

const TodoList: React.FC = () => {
  const {
    state: { todos, filter },
  } = useTodos();

  const filtered = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <ul>
      {filtered.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};

export default TodoList;
