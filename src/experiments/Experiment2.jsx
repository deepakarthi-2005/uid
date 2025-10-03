import React, { useState } from 'react';
import './experiments.css';

// Profile Header Component
const ProfileHeader = ({ user, isOnline }) => (
  <div className="profile-header">
    <div className="profile-avatar">
      <img src={user.avatar} alt={`${user.name}'s avatar`} />
      <div className={`status-indicator ${isOnline ? 'online' : 'offline'}`}></div>
    </div>
    <div className="profile-info">
      <h2 className="profile-name">{user.name}</h2>
      <p className="profile-title">{user.title}</p>
      <p className="profile-location">📍 {user.location}</p>
      <div className="profile-stats">
        <span className="stat">
          <strong>{user.followers}</strong> Followers
        </span>
        <span className="stat">
          <strong>{user.following}</strong> Following
        </span>
        <span className="stat">
          <strong>{user.posts}</strong> Posts
        </span>
      </div>
    </div>
  </div>
);

// About Section Component
const AboutSection = ({ bio, skills, interests }) => (
  <div className="about-section">
    <h3>About</h3>
    <p className="bio">{bio}</p>
    
    <div className="skills-section">
      <h4>Skills</h4>
      <div className="skills-list">
        {skills.map((skill, index) => (
          <span key={index} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
    
    <div className="interests-section">
      <h4>Interests</h4>
      <div className="interests-list">
        {interests.map((interest, index) => (
          <span key={index} className="interest-tag">
            {interest}
          </span>
        ))}
      </div>
    </div>
  </div>
);

// Experience Component
const ExperienceItem = ({ company, position, duration, description }) => (
  <div className="experience-item">
    <div className="experience-header">
      <h4 className="position">{position}</h4>
      <span className="duration">{duration}</span>
    </div>
    <p className="company">{company}</p>
    <p className="description">{description}</p>
  </div>
);

const ExperienceSection = ({ experiences }) => (
  <div className="experience-section">
    <h3>Experience</h3>
    {experiences.map((exp, index) => (
      <ExperienceItem
        key={index}
        company={exp.company}
        position={exp.position}
        duration={exp.duration}
        description={exp.description}
      />
    ))}
  </div>
);

// Contact Info Component
const ContactInfo = ({ email, phone, website, social }) => (
  <div className="contact-info">
    <h3>Contact Information</h3>
    <div className="contact-item">
      <span className="contact-label">Email:</span>
      <a href={`mailto:${email}`} className="contact-value">{email}</a>
    </div>
    <div className="contact-item">
      <span className="contact-label">Phone:</span>
      <span className="contact-value">{phone}</span>
    </div>
    <div className="contact-item">
      <span className="contact-label">Website:</span>
      <a href={website} target="_blank" rel="noopener noreferrer" className="contact-value">
        {website}
      </a>
    </div>
    <div className="social-links">
      <h4>Social Media</h4>
      {social.map((link, index) => (
        <a 
          key={index}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
        >
          {link.platform}
        </a>
      ))}
    </div>
  </div>
);

// User Selector Component
const UserSelector = ({ users, selectedUser, onUserChange }) => (
  <div className="user-selector">
    <h4>Select User Profile:</h4>
    <div className="user-buttons">
      {users.map((user, index) => (
        <button
          key={index}
          className={`user-btn ${selectedUser === index ? 'active' : ''}`}
          onClick={() => onUserChange(index)}
        >
          {user.name}
        </button>
      ))}
    </div>
  </div>
);

// Main Experiment2 Component
const Experiment2 = () => {
  const users = [
    {
      name: "Sarah Johnson",
      title: "Senior Frontend Developer",
      location: "San Francisco, CA",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      followers: "2.5K",
      following: "892",
      posts: "156",
      bio: "Passionate frontend developer with 5+ years of experience in React, Vue, and modern web technologies. Love creating beautiful, user-friendly interfaces.",
      skills: ["React", "JavaScript", "TypeScript", "CSS", "Node.js", "GraphQL"],
      interests: ["Web Development", "UI/UX Design", "Photography", "Travel"],
      experiences: [
        {
          company: "TechCorp Inc.",
          position: "Senior Frontend Developer",
          duration: "2022 - Present",
          description: "Lead frontend development for multiple client projects using React and modern web technologies."
        },
        {
          company: "StartupXYZ",
          position: "Frontend Developer",
          duration: "2020 - 2022",
          description: "Developed responsive web applications and collaborated with design team to implement user interfaces."
        }
      ],
      email: "sarah.johnson@email.com",
      phone: "+1 (555) 123-4567",
      website: "https://sarahjohnson.dev",
      social: [
        { platform: "LinkedIn", url: "https://linkedin.com/in/sarahjohnson" },
        { platform: "GitHub", url: "https://github.com/sarahjohnson" },
        { platform: "Twitter", url: "https://twitter.com/sarahjohnson" }
      ]
    },
    {
      name: "Michael Chen",
      title: "Full Stack Developer",
      location: "New York, NY",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      followers: "1.8K",
      following: "654",
      posts: "89",
      bio: "Full stack developer specializing in MERN stack. Enthusiastic about clean code, scalable architecture, and continuous learning.",
      skills: ["React", "Node.js", "MongoDB", "Express", "Python", "AWS"],
      interests: ["Backend Development", "Cloud Computing", "Machine Learning", "Gaming"],
      experiences: [
        {
          company: "Digital Solutions Ltd.",
          position: "Full Stack Developer",
          duration: "2021 - Present",
          description: "Develop and maintain full-stack applications using MERN stack and cloud technologies."
        },
        {
          company: "WebDev Agency",
          position: "Junior Developer",
          duration: "2019 - 2021",
          description: "Built responsive websites and learned modern development practices."
        }
      ],
      email: "michael.chen@email.com",
      phone: "+1 (555) 987-6543",
      website: "https://michaelchen.dev",
      social: [
        { platform: "LinkedIn", url: "https://linkedin.com/in/michaelchen" },
        { platform: "GitHub", url: "https://github.com/michaelchen" }
      ]
    },
    {
      name: "Emily Rodriguez",
      title: "UI/UX Designer & Developer",
      location: "Austin, TX",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      followers: "3.2K",
      following: "1.1K",
      posts: "234",
      bio: "Creative UI/UX designer who codes. Bridging the gap between design and development with a focus on user-centered solutions.",
      skills: ["Figma", "Adobe XD", "React", "CSS", "JavaScript", "Prototyping"],
      interests: ["Design Systems", "User Research", "Art", "Music"],
      experiences: [
        {
          company: "Design Studio Pro",
          position: "Senior UI/UX Designer",
          duration: "2023 - Present",
          description: "Lead design projects and collaborate with development teams to create exceptional user experiences."
        },
        {
          company: "Creative Agency",
          position: "UI/UX Designer",
          duration: "2021 - 2023",
          description: "Designed user interfaces for web and mobile applications with focus on usability."
        }
      ],
      email: "emily.rodriguez@email.com",
      phone: "+1 (555) 456-7890",
      website: "https://emilyrodriguez.design",
      social: [
        { platform: "Dribbble", url: "https://dribbble.com/emilyrodriguez" },
        { platform: "Behance", url: "https://behance.net/emilyrodriguez" },
        { platform: "LinkedIn", url: "https://linkedin.com/in/emilyrodriguez" }
      ]
    }
  ];

  const [selectedUserIndex, setSelectedUserIndex] = useState(0);
  const [isOnline, setIsOnline] = useState(true);

  const currentUser = users[selectedUserIndex];

  return (
    <div className="experiment2">
      <div className="experiment-container">
        <h1 className="experiment-title">Experiment 2: User Profile Page</h1>
        <p className="experiment-description">
          Dynamic user profile component demonstrating props usage with multiple user data
        </p>
        
        <UserSelector 
          users={users}
          selectedUser={selectedUserIndex}
          onUserChange={setSelectedUserIndex}
        />
        
        <div className="online-toggle">
          <label>
            <input
              type="checkbox"
              checked={isOnline}
              onChange={(e) => setIsOnline(e.target.checked)}
            />
            Show as Online
          </label>
        </div>
      </div>

      <div className="profile-container">
        <div className="profile-main">
          <ProfileHeader user={currentUser} isOnline={isOnline} />
          <AboutSection 
            bio={currentUser.bio}
            skills={currentUser.skills}
            interests={currentUser.interests}
          />
          <ExperienceSection experiences={currentUser.experiences} />
        </div>
        
        <div className="profile-sidebar">
          <ContactInfo
            email={currentUser.email}
            phone={currentUser.phone}
            website={currentUser.website}
            social={currentUser.social}
          />
        </div>
      </div>
    </div>
  );
};

export default Experiment2;
