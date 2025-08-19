import React, { useState, useContext } from 'react';
import './styles/AuthForm.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { authDataContext } from '../context/AuthContext';
import { userDataContext } from '../context/UserContext';
import { auth, provider } from "../../utils/firebase";
import { signInWithPopup } from "firebase/auth";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const{fetchUser}=useContext(userDataContext)
  const { serverUrl } = useContext(authDataContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${serverUrl}/api/auth/login`,
        { email, password },
        { withCredentials: true }
      );
      console.log("✅ Login successful:", res.data);
      fetchUser()
      navigate('/'); // Redirect after login
    } catch (error) {
      console.error("❌ Login failed:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Login failed");
    }
  };

  // Google login
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      await axios.post(
        `${serverUrl}/api/auth/google-login`,
        { name: user.displayName, email: user.email },
        { withCredentials: true }
      );

      fetchUser();
      navigate('/');
    } catch (error) {
      alert("Google login failed");
    }
  };





  return (
    <div className="auth-page">
        <div className="auth-box">

     <div className="google-login">
     
     <div className="google-login">
          <p>or</p>
          <img
            src="https://developers.google.com/identity/images/btn_google_signin_dark_normal_web.png"
            alt="Sign in with Google"
            style={{ width: "200px", cursor: "pointer" }}
            onClick={handleGoogleLogin}
          />
        </div>
    </div>

        
        <h2>Login</h2>
         
         


        <form className="auth-form" onSubmit={handleLogin}>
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
          <button type="submit">Login</button>
          <p>Don't have an account? <a href="/register">Register</a></p>
        </form>
      </div>
    </div>
  );
};

export default Login;
