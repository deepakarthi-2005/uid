import React from 'react';
import './experiments.css';

// Header Component
const Header = () => (
  <header className="header">
    <div className="container">
      <h1 className="logo">ModernWeb</h1>
      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>
  </header>
);

// Hero Section Component
const Hero = () => (
  <section className="hero">
    <div className="hero-content">
      <h2 className="hero-title">Welcome to the Future</h2>
      <p className="hero-subtitle">
        Experience cutting-edge web development with React components, 
        modern styling, and responsive design.
      </p>
      <button className="hero-btn">Get Started</button>
    </div>
  </section>
);

// Feature Card Component
const FeatureCard = ({ icon, title, description }) => (
  <div className="feature-card">
    <div className="feature-icon">{icon}</div>
    <h3 className="feature-title">{title}</h3>
    <p className="feature-description">{description}</p>
  </div>
);

// Features Section Component
const Features = () => {
  const features = [
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Optimized performance with modern React patterns and efficient rendering.'
    },
    {
      icon: '🎨',
      title: 'Beautiful Design',
      description: 'Stunning UI components with modern CSS and smooth animations.'
    },
    {
      icon: '📱',
      title: 'Responsive',
      description: 'Perfect experience across all devices and screen sizes.'
    },
    {
      icon: '🔧',
      title: 'Customizable',
      description: 'Flexible components that adapt to your specific needs.'
    }
  ];

  return (
    <section className="features">
      <div className="container">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Stats Component
const Stats = () => {
  const stats = [
    { number: '1000+', label: 'Happy Clients' },
    { number: '50+', label: 'Projects Completed' },
    { number: '24/7', label: 'Support Available' },
    { number: '99%', label: 'Satisfaction Rate' }
  ];

  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-content">
        <div className="footer-section">
          <h3>ModernWeb</h3>
          <p>Building the future of web development with React.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>Email: info@modernweb.com</p>
          <p>Phone: (555) 123-4567</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 ModernWeb. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// Main Experiment1 Component
const Experiment1 = () => {
  return (
    <div className="experiment1">
      <div className="experiment-container">
        <h1 className="experiment-title">Experiment 1: React Website</h1>
        <p className="experiment-description">
          A complete React website showcasing components, elements, and modern styling
        </p>
      </div>
      
      <div className="website-demo">
        <Header />
        <Hero />
        <Features />
        <Stats />
        <Footer />
      </div>
    </div>
  );
};

export default Experiment1;
