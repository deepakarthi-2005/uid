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
    <div className="experiment-container">
      <h1 className="experiment-title">React Experiments Collection</h1>
      <p className="experiment-description">
        Explore 10 comprehensive React experiments showcasing different concepts, 
        from basic components to advanced state management and routing.
      </p>
      
      <div className="grid grid-2" style={{ marginTop: '40px' }}>
        {experiments.map(exp => (
          <Link 
            key={exp.id} 
            to={exp.path} 
            className="experiment-card"
            style={{ textDecoration: 'none' }}
          >
            <div 
              className="card"
              style={{ 
                background: `linear-gradient(135deg, ${exp.color}20 0%, ${exp.color}10 100%)`,
                border: `2px solid ${exp.color}30`
              }}
            >
              <h3 style={{ color: exp.color, marginBottom: '15px' }}>
                Experiment {exp.id}: {exp.title}
              </h3>
              <p style={{ color: '#666', lineHeight: '1.6' }}>
                {exp.description}
              </p>
              <div 
                className="btn btn-primary" 
                style={{ 
                  background: `linear-gradient(135deg, ${exp.color} 0%, ${exp.color}dd 100%)`,
                  marginTop: '20px',
                  display: 'inline-block'
                }}
              >
                Explore →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
