import React from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const experiments = [
    { id: 1, name: 'React Website', path: '/experiment1' },
    { id: 2, name: 'User Profile', path: '/experiment2' },
    { id: 3, name: 'Calculator', path: '/experiment3' },
    { id: 4, name: 'E-commerce', path: '/experiment4' },
    { id: 5, name: 'Counter App', path: '/experiment5' },
    { id: 6, name: 'Item List Form', path: '/experiment6' },
    { id: 7, name: 'Weather App', path: '/experiment7' },
    { id: 8, name: 'CRUD App', path: '/experiment8' },
    { id: 9, name: 'Todo List', path: '/experiment9' },
    { id: 10, name: 'Authentication', path: '/experiment10' }
  ];

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          React Experiments
        </Link>
        <div className="nav-menu">
          {experiments.map(exp => (
            <Link 
              key={exp.id} 
              to={exp.path} 
              className="nav-link"
            >
              Exp {exp.id}: {exp.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
