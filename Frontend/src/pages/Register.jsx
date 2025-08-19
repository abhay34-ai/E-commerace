import React, { useState } from 'react';
import './styles/AuthForm.css';
import { useContext } from 'react';
import { authDataContext } from '../context/AuthContext';
import { userDataContext } from '../context/UserContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { auth, provider } from "../../utils/firebase";
import { signInWithPopup } from "firebase/auth";


const Register = () => {
 const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const{fetchUser}=useContext(userDataContext)
  // Firebase imports


 let {serverUrl}=useContext(authDataContext)
  const navigate = useNavigate();

 const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${serverUrl}/api/auth/register`,
        { name, email, password },
        { withCredentials: true }
      );

      console.log("✅ Registration successful", res.data);
      fetchUser()
      navigate('/login'); 
    } catch (error) {
      console.error("❌ Registration failed:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Registration failed");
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



        <h2>Create Account</h2>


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
        <form className="auth-form" onSubmit={handleRegister}>
          <input type="text" placeholder="Name" onChange={(e) => setName(e.target.value)} value={name} required />
          <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} value={email} required />
          <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)}value={password} required />
          <button type="submit">Register</button>
          <p>Already have an account? <a href="/login">Login</a></p>
        </form>
      </div>
    </div>
  );
};

export default Register;
