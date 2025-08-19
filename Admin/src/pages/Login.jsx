// src/components/Login.jsx
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthDataContext } from '../context/AuthContext';
import {AdminDataContext} from '../context/AdminContext';
import './AuthForm.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  let{checkAdmin}=useContext(AdminDataContext)
  const { serverUrl } = useContext(AuthDataContext);
  const navigate = useNavigate();

  const AdminLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        `${serverUrl}/api/auth/adminlogin`,
        { email, password },
        { withCredentials: true }
      );
      console.log('✅ Admin Login successful:', res.data);
      // Redirect admin after successful login
      checkAdmin();
      navigate('/');


    } catch (error) {
      console.error('❌ Admin Login failed:', error.response?.data || error.message);
      alert(error.response?.data?.message || 'Admin Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Admin Login</h2>
        <span>Welcome to One Cart, please log in as Admin</span>

        <form className="auth-form" onSubmit={AdminLogin}>
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
          
        </form>
      </div>
    </div>
  );
};

export default Login;
