import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const experiments = [
    {
      id: 1,
      title: 'React Website',
      description: 'A complete React website showcasing components, elements, and modern styling',
      path: '/experiment1',
      color: '#667eea'
    },
    {
      id: 2,
      title: 'User Profile Page',
      description: 'Dynamic user profile component demonstrating props usage',
      path: '/experiment2',
      color: '#764ba2'
    },
    {
      id: 3,
      title: 'Calculator App',
      description: 'Interactive calculator performing basic arithmetic with React state',
      path: '/experiment3',
      color: '#f093fb'
    },
    {
      id: 4,
      title: 'E-commerce Website',
      description: 'Multi-page e-commerce site with React Router navigation',
      path: '/experiment4',
      color: '#f5576c'
    },
    {
      id: 5,
      title: 'Counter Application',
      description: 'Simple counter with increment/decrement functionality',
      path: '/experiment5',
      color: '#4facfe'
    },
    {
      id: 6,
      title: 'Item List Form',
      description: 'Form to add, display, and manage items in a dynamic list',
      path: '/experiment6',
      color: '#43e97b'
    },
    {
      id: 7,
      title: 'Weather Application',
      description: 'Weather forecast app for specific locations',
      path: '/experiment7',
      color: '#38ef7d'
    },
    {
      id: 8,
      title: 'CRUD Application',
      description: 'Full CRUD operations for data management',
      path: '/experiment8',
      color: '#ff9a9e'
    },
    {
      id: 9,
      title: 'Todo List with Hooks',
      description: 'Modern todo list application using React hooks',
      path: '/experiment9',
      color: '#a8edea'
    },
    {
      id: 10,
      title: 'Authentication System',
      description: 'Complete user authentication with signup, login, and logout',
      path: '/experiment10',
      color: '#d299c2'
    }
  ];

  return (
    <div className="home-container">
      <div className="home-header">
        <h2 className="home-title">Welcome</h2>
        <p className="home-subtitle">Choose an experiment from the chips in the header or from below.</p>
      </div>

      <div className="exp-list-grid">
        {experiments.map((exp) => (
          <div key={exp.id} className="exp-list-item">
            <div className="exp-list-text">Open Experiment</div>
            <Link to={exp.path} className="exp-code">EXP-{exp.id}</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
