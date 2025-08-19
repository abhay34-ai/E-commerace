import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from "../assets/logo.png";
import axios from 'axios';
import { AuthDataContext } from '../context/AuthContext';
import { AdminDataContext } from '../context/AdminContext';
import './styles/Nav.css'; // Import the CSS file

function Nav() {
    let navigate = useNavigate();
    let { serverUrl } = useContext(AuthDataContext);
    let { checkAdmin } = useContext(AdminDataContext);

    const logOut = async () => {
        try {
            const result = await axios.get(serverUrl + "/api/auth/logout", { withCredentials: true });
            console.log(result.data);
            checkAdmin();
            navigate("/login");
        } catch (error) {
            console.log(error);
            toast.error("LogOut Failed");
        }
    };

    return (
        <div className="navbar">
            <div className="navbar-left" onClick={() => navigate("/")}>
                <img src={logo} alt="Logo" className="logo" />
                <h1 className="brand-name">OneCart</h1>
            </div>

            <button className="logout-btn" onClick={logOut}>
                Log Out
            </button>
        </div>
    );
}

export default Nav;
