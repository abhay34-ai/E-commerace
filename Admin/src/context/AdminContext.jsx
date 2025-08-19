import { createContext, useContext, useEffect, useState } from 'react'
import { AuthDataContext } from './AuthContext'
import axios from 'axios'

export const AdminDataContext = createContext()

function AdminContext({ children }) {
  let [adminData, setAdminData] = useState(null)
  let { serverUrl } = useContext(AuthDataContext)

  const checkAdmin = async () => {
    try {
      const result = await axios.get(
        serverUrl + "/api/user/getadmin",
        { withCredentials: true }
      )
      setAdminData(result.data)
      console.log("✅ Admin data fetched:", result.data)
    } catch (error) {
      setAdminData(null)
      if (error.response?.status !== 400) {
        console.error("❌ Error fetching admin data:", error)
      }
    }
  }

  useEffect(() => {
    checkAdmin()
  }, [])

  let value = {
    adminData,
    setAdminData,
    checkAdmin
  }

  return (
    <div>
      <AdminDataContext.Provider value={value}>
        {children}
      </AdminDataContext.Provider>
    </div>
  )
}

export default AdminContext
