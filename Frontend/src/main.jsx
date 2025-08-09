// main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import AuthContext from './context/AuthContext.jsx'  // 👈 import the provider
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthContext> 
  
      <App />
  
    </AuthContext>
  </BrowserRouter>
)
