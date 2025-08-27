// src/Components/Navbar.tsx
import React from 'react';
import './Navbar.css'; 

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">MyTodoApp</div>
      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">About</a>
      </div>
    </nav>
  );
};

export default Navbar;
