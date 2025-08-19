import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Orders from './pages/Orders';
import List from './pages/Lists';
import Add from './pages/Add';
import './App.css'
import { useContext } from 'react';
import { AdminDataContext } from './context/AdminContext';


function App() {
        let{adminData}=useContext(AdminDataContext)

  return (
    <>
    {(!adminData) ?  <Login /> :   <>
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/list" element={<List />} />
      <Route path="/add" element={<Add />} />
    
    </Routes>
 </>
    }


    </>
  )
}

export default App


