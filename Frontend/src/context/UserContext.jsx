import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";

export const userDataContext = createContext();

function UserContext({ children }) {
 let serverUrl = "http://localhost:5000"
  const [user, setUser] = useState();
 

  // Function to fetch current user
  const fetchUser = async () => {
    try {
      const res = await axios.get(`${serverUrl}/api/user/getuser`, {
        withCredentials: true, // send cookies with request
      });
      setUser(res.data.user);
      console.log(res.data.user);
    } catch (error) {
      console.error("❌ Failed to fetch current user:", error);
      setUser(null);
    } 
  };

  // Fetch user once when context mounts
  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <userDataContext.Provider value={{ user, setUser, fetchUser }}>
      {children}
    </userDataContext.Provider>
  );
}

export default UserContext;
