import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { BookOpen, Upload, Users, Calendar, Star, TrendingUp, Shield, Mail } from 'lucide-react';
import { newsletterAPI } from '../../services/api';

const Home = () => {
  const { isAuthenticated, user } = useAuth();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await newsletterAPI.subscribe(email);
      setSubscribed(true);
      setEmail('');
    } catch (error) {
      console.error('Newsletter subscription failed:', error);
    }
    
    setLoading(false);
  };

  const features = [
    {
      icon: <BookOpen size={40} />,
      title: "Vast Resource Library",
      description: "Access thousands of study materials, notes, and academic resources organized by department and subject."
    },
    {
      icon: <Upload size={40} />,
      title: "Easy Upload System",
      description: "Faculty and students can easily upload and share educational materials with the community."
    },
    {
      icon: <Users size={40} />,
      title: "Community Driven",
      description: "Join a vibrant community of students, faculty, and academic professionals sharing knowledge."
    },
    {
      icon: <Shield size={40} />,
      title: "Quality Assured",
      description: "All uploaded materials go through an approval process to ensure quality and relevance."
    },
    {
      icon: <Star size={40} />,
      title: "Rating & Reviews",
      description: "Rate and review resources to help others find the most helpful materials."
    },
    {
      icon: <Calendar size={40} />,
      title: "Academic Calendar",
      description: "Stay updated with important academic dates, events, and deadlines."
    }
  ];

  const stats = [
    { number: "5000+", label: "Resources" },
    { number: "1200+", label: "Students" },
    { number: "150+", label: "Faculty" },
    { number: "20+", label: "Departments" }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Resource Hub</h1>
          <p>Your one-stop destination for academic resources, study materials, and educational content. Join our community of learners and educators sharing knowledge.</p>
          
          {isAuthenticated ? (
            <div className="hero-actions">
              <Link to="/resources" className="btn btn-primary">
                Browse Resources
              </Link>
              <Link to="/upload" className="btn btn-secondary">
                Upload Material
              </Link>
            </div>
          ) : (
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/resources" className="btn btn-secondary">
                Browse Resources
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2>Why Choose College Resource Hub?</h2>
          <p>Discover the features that make learning and teaching easier</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      {isAuthenticated && (
        <section className="quick-actions-section">
          <div className="section-header">
            <h2>Quick Actions</h2>
            <p>Welcome back, {user?.name}!</p>
          </div>
          
          <div className="quick-actions-grid">
            <Link to="/resources" className="quick-action-card">
              <BookOpen size={30} />
              <h3>Browse Resources</h3>
              <p>Explore available study materials</p>
            </Link>
            
            <Link to="/upload" className="quick-action-card">
              <Upload size={30} />
              <h3>Upload Material</h3>
              <p>Share your knowledge</p>
            </Link>
            
            <Link to="/bookmarks" className="quick-action-card">
              <Star size={30} />
              <h3>My Bookmarks</h3>
              <p>Access saved resources</p>
            </Link>
            
            <Link to="/calendar" className="quick-action-card">
              <Calendar size={30} />
              <h3>Academic Calendar</h3>
              <p>View upcoming events</p>
            </Link>
          </div>
        </section>
      )}

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <div className="newsletter-text">
            <h2>Stay Updated</h2>
            <p>Subscribe to our newsletter for the latest updates, new resources, and academic announcements.</p>
          </div>
          
          {subscribed ? (
            <div className="newsletter-success">
              <h3>Thank you for subscribing!</h3>
              <p>You'll receive updates about new resources and announcements.</p>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
              <div className="newsletter-input-group">
                <Mail size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                />
                <button type="submit" disabled={loading}>
                  {loading ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start Learning?</h2>
          <p>Join thousands of students and faculty members who are already using College Resource Hub to enhance their academic journey.</p>
          
          {!isAuthenticated && (
            <div className="cta-actions">
              <Link to="/register" className="btn btn-primary">
                Create Account
              </Link>
              <Link to="/login" className="btn btn-secondary">
                Sign In
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;