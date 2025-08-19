/* Updated ListPage.jsx with proper CSS classes for alignment and card size */
import { useEffect, useState, useContext } from 'react';
import Nav from '../component/Nav';
import Sidebar from '../component/Sidebar';
import { AuthDataContext } from '../context/AuthContext';
import axios from 'axios';
import './styles/list.css';

const Lists = () => {
  const [list, setList] = useState([]);
  const { serverUrl } = useContext(AuthDataContext);

  const fetchList = async () => {
    try {
      const result = await axios.get(serverUrl + "/api/product/list");
      setList(result.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const removeList = async (id) => {
    try {
      const result = await axios.post(`${serverUrl}/api/product/remove/${id}`, {}, { withCredentials: true });
      if (result.data) {
        fetchList();
      } else {
        console.error("Failed to remove Product");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="listpage-container">
      <Nav />
      <div className="listpage-main">
        <Sidebar />
        <div className="listpage-content">
          <h2 className="listpage-title">All Listed Products</h2>

          {list?.length > 0 ? (
            <div className="list-grid">
              {list.map((item, index) => (
                <div className="list-card" key={index}>
                  <img src={item.image1} className="list-card-image" alt={item.name} />
                  <div className="list-card-details">
                    <div className="list-card-name">{item.name}</div>
                    <div className="list-card-category">{item.category}</div>
                    <div className="list-card-price">₹{item.price}</div>
                  </div>
                  <button className="list-card-remove" onClick={() => removeList(item._id)}>Remove</button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-products">No products available.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Lists;
