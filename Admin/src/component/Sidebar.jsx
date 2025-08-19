import { IoIosAddCircleOutline } from "react-icons/io";
import { FaRegListAlt } from "react-icons/fa";
import { SiTicktick } from "react-icons/si";
import { useNavigate } from 'react-router-dom';
import './styles/Sidebar.css'; // Import the CSS file

function Sidebar() {
  let navigate = useNavigate();

  return (
    <div className="sidebar">
      <div className="sidebar-menu">

        <div 
          className="sidebar-item"
          onClick={() => navigate('/add')}
        >
          <IoIosAddCircleOutline className="sidebar-icon" />
          <p>Add Items</p>
        </div>

        <div 
          className="sidebar-item"
          onClick={() => navigate('/list')}
        >
          <FaRegListAlt className="sidebar-icon" />
          <p>List Items</p>
        </div>

        <div 
          className="sidebar-item"
          onClick={() => navigate('/orders')}
        >
          <SiTicktick className="sidebar-icon" />
          <p>View Orders</p>
        </div>

      </div>
    </div>
  );
}

export default Sidebar;
