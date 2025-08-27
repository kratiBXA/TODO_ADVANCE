import React from 'react';
import { TodoProvider } from './Context/TodoContext';
import TodoInput from './Components/TodoInput';
import TodoList from './Components/TodoList';
import Filter from './Components/Filter';
import './style/Todo.css'; 
import Navbar from './Components/Navbar';



const App: React.FC = () => (
  <TodoProvider>
  <Navbar />
   <div className="container">
      <h1>Advanced Todo List</h1>
      <TodoInput />
      <Filter />
      <TodoList />
    </div>
  </TodoProvider>
);



export default App;
