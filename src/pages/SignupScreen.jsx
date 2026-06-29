import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SignupScreen = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: ''
  });
  const [isAgency, setIsAgency] = useState('Yes');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    navigate('/profile');
  };

  return (
    <div className="page-container" style={{ paddingBottom: '20px' }}>
      <div className="signup-form-container">
        <h1>Create your <br />PopX account</h1>
        
        <div style={{ marginTop: '30px' }}>
          <div className="form-group required">
            <label>Full Name</label>
            <input 
              type="text" 
              name="fullName"
              placeholder="Marry Doe" 
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group required">
            <label>Phone number</label>
            <input 
              type="text" 
              name="phone"
              placeholder="Marry Doe" 
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group required">
            <label>Email address</label>
            <input 
              type="email" 
              name="email"
              placeholder="Marry Doe" 
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group required">
            <label>Password</label>
            <input 
              type="password" 
              name="password"
              placeholder="Marry Doe" 
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label>Company name</label>
            <input 
              type="text" 
              name="company"
              placeholder="Marry Doe" 
              value={formData.company}
              onChange={handleChange}
            />
          </div>
          
          <div className="radio-group-container">
            <div className="radio-label-main">Are you an Agency?<span>*</span></div>
            <div className="radio-options">
              <label className="radio-option">
                <div className={`radio-custom ${isAgency === 'Yes' ? 'active' : 'inactive'}`}></div>
                <input 
                  type="radio" 
                  name="agency" 
                  value="Yes" 
                  checked={isAgency === 'Yes'}
                  onChange={() => setIsAgency('Yes')}
                  style={{ display: 'none' }}
                />
                Yes
              </label>
              <label className="radio-option">
                <div className={`radio-custom ${isAgency === 'No' ? 'active' : 'inactive'}`}></div>
                <input 
                  type="radio" 
                  name="agency" 
                  value="No" 
                  checked={isAgency === 'No'}
                  onChange={() => setIsAgency('No')}
                  style={{ display: 'none' }}
                />
                No
              </label>
            </div>
          </div>
        </div>
        
        <button 
          className="btn btn-primary"
          style={{ marginTop: 'auto' }}
          onClick={handleSignup}
        >
          Create Account
        </button>
      </div>
    </div>
  )
}

export default SignupScreen
