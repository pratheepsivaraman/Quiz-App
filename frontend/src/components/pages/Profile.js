import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  User, Mail, Building, Shield, Edit, Save, X, Camera, 
  MapPin, Calendar, Phone, Globe, Award, Settings,
  CheckCircle, AlertCircle, Clock
} from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    department: user?.department || '',
    phone: user?.phone || '',
    location: user?.location || '',
    bio: user?.bio || '',
    website: user?.website || ''
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        department: user.department || '',
        phone: user.phone || '',
        location: user.location || '',
        bio: user.bio || '',
        website: user.website || ''
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, you would make an API call to update the user profile
      console.log('Saving profile data:', formData);
      
      setMessage({ text: 'Profile updated successfully!', type: 'success' });
      setIsEditing(false);
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    } catch (error) {
      setMessage({ text: 'Failed to update profile. Please try again.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      department: user?.department || '',
      phone: user?.phone || '',
      location: user?.location || '',
      bio: user?.bio || '',
      website: user?.website || ''
    });
    setIsEditing(false);
    setMessage({ text: '', type: '' });
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'admin': return '#ef4444';
      case 'faculty': return '#10b981';
      case 'student': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return <Settings size={16} />;
      case 'faculty': return <Award size={16} />;
      case 'student': return <User size={16} />;
      default: return <Shield size={16} />;
    }
  };

  const getJoinedDate = () => {
    // In a real app, this would come from user data
    const date = new Date();
    date.setMonth(date.getMonth() - 3); // Simulate 3 months ago
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* Profile Header Card */}
        <div className="profile-header-card">
          <div className="profile-cover">
            <div className="profile-avatar-container">
              <div className="profile-avatar-large">
                <User size={40} />
              </div>
              <button className="avatar-edit-btn" title="Change Profile Picture">
                <Camera size={16} />
              </button>
            </div>
          </div>
          
          <div className="profile-header-content">
            <div className="profile-header-info">
              <h1 className="profile-name">{user?.name}</h1>
              <div className="profile-meta">
                <div 
                  className="role-badge-large"
                  style={{ backgroundColor: getRoleBadgeColor(user?.role) }}
                >
                  {getRoleIcon(user?.role)}
                  <span>{user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}</span>
                </div>
                <div className="joined-date">
                  <Calendar size={14} />
                  <span>Joined {getJoinedDate()}</span>
                </div>
              </div>
              <div className="profile-stats">
                <div className="stat-item">
                  <div className="stat-number">12</div>
                  <div className="stat-label">Resources</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">5</div>
                  <div className="stat-label">Bookmarks</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">8</div>
                  <div className="stat-label">Downloads</div>
                </div>
              </div>
            </div>
            
            <div className="profile-header-actions">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn btn-primary"
                >
                  <Edit size={16} />
                  Edit Profile
                </button>
              ) : (
                <div className="edit-actions">
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    className="btn btn-success"
                  >
                    {loading ? <Clock size={16} className="spinning" /> : <Save size={16} />}
                    {loading ? 'Saving...' : 'Save'}
                  </button>
                  <button
                    onClick={handleCancel}
                    disabled={loading}
                    className="btn btn-secondary"
                  >
                    <X size={16} />
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Message Alert */}
        {message.text && (
          <div className={`alert alert-${message.type}`}>
            {message.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
            {message.text}
          </div>
        )}

        {/* Profile Content */}
        <div className="profile-content">
          {/* Personal Information */}
          <div className="profile-section">
            <div className="section-header">
              <h2>Personal Information</h2>
              <p>Manage your personal details and contact information</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">
                  <User size={18} />
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your full name"
                  />
                ) : (
                  <div className="form-value">{user?.name || 'Not specified'}</div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Mail size={18} />
                  Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your email"
                  />
                ) : (
                  <div className="form-value">{user?.email}</div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Building size={18} />
                  Department
                </label>
                {isEditing ? (
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    className="form-select"
                  >
                    <option value="">Select Department</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Information Technology">Information Technology</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                    <option value="Civil Engineering">Civil Engineering</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Biology">Biology</option>
                    <option value="Business Administration">Business Administration</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Other">Other</option>
                  </select>
                ) : (
                  <div className="form-value">{user?.department || 'Not specified'}</div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Phone size={18} />
                  Phone Number
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your phone number"
                  />
                ) : (
                  <div className="form-value">{formData.phone || 'Not specified'}</div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  <MapPin size={18} />
                  Location
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your location"
                  />
                ) : (
                  <div className="form-value">{formData.location || 'Not specified'}</div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Globe size={18} />
                  Website
                </label>
                {isEditing ? (
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your website URL"
                  />
                ) : (
                  <div className="form-value">
                    {formData.website ? (
                      <a href={formData.website} target="_blank" rel="noopener noreferrer" className="link">
                        {formData.website}
                      </a>
                    ) : (
                      'Not specified'
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="form-group full-width">
              <label className="form-label">
                <User size={18} />
                Bio
              </label>
              {isEditing ? (
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  className="form-textarea"
                  placeholder="Tell us about yourself..."
                  rows="4"
                />
              ) : (
                <div className="form-value bio-text">
                  {formData.bio || 'No bio added yet.'}
                </div>
              )}
            </div>
          </div>

          {/* Account Information */}
          <div className="profile-section">
            <div className="section-header">
              <h2>Account Information</h2>
              <p>View your account details and settings</p>
            </div>
            
            <div className="info-grid">
              <div className="info-item">
                <div className="info-label">
                  <Shield size={18} />
                  Account Role
                </div>
                <div className="info-value">
                  <div 
                    className="role-badge"
                    style={{ backgroundColor: getRoleBadgeColor(user?.role) }}
                  >
                    {getRoleIcon(user?.role)}
                    {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
                  </div>
                </div>
              </div>

              <div className="info-item">
                <div className="info-label">
                  <Calendar size={18} />
                  Member Since
                </div>
                <div className="info-value">{getJoinedDate()}</div>
              </div>

              <div className="info-item">
                <div className="info-label">
                  <CheckCircle size={18} />
                  Account Status
                </div>
                <div className="info-value">
                  <span className="status-badge active">Active</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="profile-section">
            <div className="section-header">
              <h2>Quick Actions</h2>
              <p>Manage your account and preferences</p>
            </div>
            
            <div className="action-grid">
              <button className="action-card">
                <Shield size={24} />
                <div className="action-content">
                  <h3>Change Password</h3>
                  <p>Update your account password</p>
                </div>
              </button>

              <button className="action-card">
                <Settings size={24} />
                <div className="action-content">
                  <h3>Privacy Settings</h3>
                  <p>Manage your privacy preferences</p>
                </div>
              </button>

              <button className="action-card">
                <Mail size={24} />
                <div className="action-content">
                  <h3>Email Preferences</h3>
                  <p>Configure email notifications</p>
                </div>
              </button>

              <button 
                onClick={logout}
                className="action-card danger"
              >
                <X size={24} />
                <div className="action-content">
                  <h3>Sign Out</h3>
                  <p>Sign out of your account</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;