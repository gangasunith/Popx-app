import React from 'react'
import avatarImg from '../assets/avatar.png'

const ProfileScreen = () => {
  return (
    <div style={{ backgroundColor: '#F7F8F9', height: '100%' }}>
      <div className="header-white">
        Account Settings
      </div>
      
      <div className="profile-container">
        <div className="profile-header">
          <div className="avatar-wrapper">
            <img src={avatarImg} alt="Profile" className="avatar-image" />
            <div className="camera-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
            </div>
          </div>
          <div className="profile-info">
            <h2>Marry Doe</h2>
            <p>Marry@Gmail.Com</p>
          </div>
        </div>
        
        <div className="profile-bio">
          <p>
            As a member of Educase India, you have access to our personalized school management system. Manage Your profile, Customize your dashboard and enjoy seamless experience
          </p>
        </div>
        
        <div className="dashed-divider"></div>
      </div>
    </div>
  )
}

export default ProfileScreen
