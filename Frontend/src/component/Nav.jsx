// Nav.jsx
import React, { useContext, useState } from "react";
import "./Nav.css";
import { FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";
import { IoSearchCircle } from "react-icons/io5";
import { userDataContext } from "../context/UserContext";
import { ShopDataContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";

import axios from "axios";

const Nav = () => {
  const { user,fetchUser } = useContext(userDataContext);
  const [showProfile, setShowProfile] = useState(false);
  
    let { search,setSearch,showSearch,setShowSearch,getCartCount} = useContext(ShopDataContext);
  
  const navigate=useNavigate()
   let serverUrl = "http://localhost:5000"

  const handleLogout = async ()=>{
    try {
        const result=await axios.get(`${serverUrl}/api/auth/logout`,
        { withCredentials: true });
        console.log(result.data)
         fetchUser()
         navigate("/login")
    } catch (error) {
        console.log(error)
    }
  }



  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "collection", path: "/collection" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <nav className="navbar">
      {/* LEFT: Logo */}
      <div className="logo">
        <img src="/logo.png" alt="Logo" className="logo-img" />
        <h1 className="logo-title">ONE CART</h1>
      </div>

      {/* CENTER: Nav Links */}
         <ul className="nav-list" role="menu" aria-label="Main navigation">
      {navItems.map(({ label, path }) => (
        <li
          key={label}
          role="menuitem"
          tabIndex={0}
          className="nav-item cursor-pointer"
          onClick={() => navigate(path)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              navigate(path);
            }
          }}
        >
          {label}
        </li>
      ))}
    </ul>


      {/* RIGHT: Icons & User */}

      <div className="nav-icons">
    
{!showSearch && (
  <button
    aria-label="Toggle Search"
    className="icon-btn"
    onClick={() => {
      setShowSearch(prev => !prev);
      navigate("/collection");
    }}
  >
    <FiSearch className="w-[38px] h-[38px] text-[#000000] cursor-pointer" />
  </button>
)}

{showSearch && (
  <button
    aria-label="Toggle Search"
    className="icon-btn"
    onClick={() => setShowSearch(prev => !prev)}
  >
    <IoSearchCircle className="w-[38px] h-[38px] text-[#000000] cursor-pointer" />
  </button>
)}





        <div
  className="cart-icon-wrapper"
  role="button"
  tabIndex={0}
  aria-label="Cart"
>
  <FiShoppingCart
    className="icon"
    onClick={() => navigate("/cart")}
  />
  {getCartCount() > 0 && (
    <span
      className="cart-count"
      aria-live="polite"
      aria-atomic="true"
    >
      <p>{getCartCount()}</p>
    </span>
  )}
</div>




        {!user ? (
          <button aria-label="User login" className="icon-btn">
            <FiUser onClick={() => setShowProfile((prev) => !prev)}/>
          </button>
        ) : (
          <div className="user-initial" tabIndex={0} aria-label={`User: ${user.name}`} onClick={() => setShowProfile((prev) => !prev)}>
            {user.name.slice(0, 1).toUpperCase()}
          </div>
        )}
      </div>




      {/* SEARCH INPUT */}
      {showSearch && (
        <div className="search-wrapper">
          <input
            type="search"
            className="search-input"
            placeholder="Search here..."
            autoFocus
            aria-label="Search"
            onChange={(e)=>setSearch(e.target.value)}
            value={search}
          />
        </div>
      )}

      {/* Show Profile info */}
      {showProfile && (
        <div className="profile-wrapper">

          {!user && <li onClick={()=>{navigate('/login');setShowProfile(false)}}>LogIn</li>

                }
        {user &&  <li  onClick={()=>{handleLogout();setShowProfile(false)}}  >LogOut</li>}

          <li onClick={()=>navigate('/order')}>Order</li>

          <li onClick={()=>navigate('/about')} >About</li>
        </div>
      )}

    </nav>
  );
};

export default Nav;
