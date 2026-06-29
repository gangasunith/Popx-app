import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LoginScreen = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    navigate('/profile');
  };

  const isFormValid = email.length > 0 && password.length > 0;

  return (
    <div className="page-container">
      <div className="login-form-container">
        <h1>Signin to your <br />PopX account</h1>
        <p className="subtitle">
          Lorem ipsum dolor sit amet, <br/>
          consectetur adipiscing elit,
        </p>
        
        <div style={{ marginTop: '20px' }}>
          <div className="form-group required">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="Enter email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div className="form-group required">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Enter password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
        
        <button 
          className={`btn ${isFormValid ? 'btn-primary' : 'btn-disabled'}`}
          style={{ marginTop: '10px' }}
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  )
}

export default LoginScreen
