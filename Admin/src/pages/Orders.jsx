import React, { useState, useEffect } from 'react';
import Nav from '../component/Nav';
import Sidebar from '../component/Sidebar';
import axios from 'axios';
import { SiEbox } from "react-icons/si";
import './styles/Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const serverUrl = "http://localhost:5000";

  const fetchAllOrders = async () => {
    try {
      const result = await axios.post(`${serverUrl}/api/order/list`, {}, { withCredentials: true });
      setOrders(result.data.reverse());
      console.log(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const statusHandler = async (e, orderId) => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/order/status`,
        { orderId, status: e.target.value },
        { withCredentials: true }
      );
      if (result.data) {
        await fetchAllOrders();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="orders-container">
      <Nav />
      <div className="orders-wrapper">
        <Sidebar />
        <div className="orders-content">
          <div className="orders-title">All Orders List</div>
          {orders.map((order, index) => (
            <div key={index} className="order-card">
              <SiEbox className="order-icon" />
              <div className="order-items">
                {order.items.map((item, idx) => (
                  <p key={idx}>
                    {item.name.toUpperCase()} * {item.quantity} <span>{item.size}</span>
                    {idx !== order.items.length - 1 && ','}
                  </p>
                ))}
              </div>
              <div className="order-address">
                <p>{order.address.firstName + " " + order.address.lastName}</p>
                <p>{order.address.street + ", "}</p>
                <p>
                  {order.address.city + ", " + order.address.state + ", " + order.address.country + ", " + order.address.pinCode}
                </p>
                <p>{order.address.phone}</p>
              </div>
              <div className="order-info">
                <p>Items : {order.items.length}</p>
                <p>Method : {order.paymentMethod}</p>
                <p>Payment : {order.payment ? 'Done' : 'Pending'}</p>
                <p>Date : {new Date(order.date).toLocaleDateString()}</p>
                <p className="order-price">₹ {order.amount}</p>
              </div>
              <select
                value={order.status}
                className="order-status-select"
                onChange={(e) => statusHandler(e, order._id)}
              >
                <option value="Order Placed">Order Placed</option>
                <option value="Packing">Packing</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orders;
